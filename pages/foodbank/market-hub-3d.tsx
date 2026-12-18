import Head from "next/head";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";

interface ZoneDef {
  id: string;
  name: string;
  sq: number;
  x: number;
  z: number;
  w: number;
  d: number;
  floor: string;
  sw: string;
  k: string;
  p: string;
  l: string[];
}

const ZONE_DEFS: ZoneDef[] = [
  {
    id: "food",
    name: "Food Market",
    sq: 6000,
    x: 0,
    z: 0,
    w: 80,
    d: 75,
    floor: "#f4e2c8",
    sw: "#f0c592",
    k: "Free or pay-what-you-can",
    p: "A full grocery floor where neighbours choose their own fresh produce, dairy, protein and staples with a points allowance sized to their household.",
    l: [
      "Refrigerated and frozen cases",
      "Grocery aisles and produce tables",
      "Checkout lanes: pay nothing, or a little if able",
      "Cultural, halal and infant needs",
    ],
  },
  {
    id: "clothing",
    name: "Clothing Market",
    sq: 4000,
    x: 80,
    z: 0,
    w: 53.3,
    d: 75,
    floor: "#efdcd6",
    sw: "#e6b7aa",
    k: "New and gently used",
    p: "Clothing for every season and every age, arranged like a store, with fitting rooms. New brand-name stock comes through Brands for Canada.",
    l: [
      "Racks by size and season",
      "Four fitting rooms",
      "Winter coats, school and work wear",
      "Welcome desk at the main entrance",
    ],
  },
  {
    id: "pathways",
    name: "Pathways Hub",
    sq: 1500,
    x: 133.3,
    z: 0,
    w: 66.7,
    d: 22.5,
    floor: "#d7e6e2",
    sw: "#9cc7bc",
    k: "A way forward",
    p: "Help with benefits, tax filing, jobs and newcomer settlement, plus a small community pharmacy run by a licensed partner. Home base for the Pathways Mobile van.",
    l: [
      "Navigator desks for benefits, tax and jobs",
      "Community pharmacy (about 400 sq ft)",
      "Private meeting room",
      "Pathways Mobile parked out front",
    ],
  },
  {
    id: "kitchen",
    name: "Community Kitchen",
    sq: 1500,
    x: 133.3,
    z: 22.5,
    w: 66.7,
    d: 22.5,
    floor: "#dfe7d3",
    sw: "#b5cb98",
    k: "Classes and meals",
    p: "A teaching kitchen for cooking classes and shared community meals, including our annual Community Christmas Luncheon.",
    l: ["Commercial cooking line", "Teaching island", "Seating for shared meals"],
  },
  {
    id: "support",
    name: "Support",
    sq: 2000,
    x: 133.3,
    z: 45,
    w: 66.7,
    d: 30,
    floor: "#ebe5d8",
    sw: "#d4c8ae",
    k: "Volunteers, offices, family room",
    p: "Space for the people who make it run: a volunteer lounge, staff offices, and a family room where children can play while parents shop.",
    l: ["Volunteer lounge and lockers", "Staff offices", "Family room"],
  },
  {
    id: "warehouse",
    name: "Warehouse",
    sq: 5000,
    x: 0,
    z: 75,
    w: 200,
    d: 25,
    floor: "#d9d9d6",
    sw: "#b9bcbf",
    k: "Cold chain and logistics",
    p: "Cold and frozen storage, sorting and a loading dock served by two refrigerated pickup trucks running daily donor routes.",
    l: [
      "Walk-in cooler and freezer",
      "Pallet racking and sorting tables",
      "Three dock doors",
      "Two refrigerated trucks",
    ],
  },
];

function MarketHub3DPage() {
  const appRef = useRef<HTMLDivElement | null>(null);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState<"cut" | "ext">("cut");
  const [labelsOn, setLabelsOn] = useState(true);
  const [spinOn, setSpinOn] = useState(false);
  const [activeZoneId, setActiveZoneId] = useState<string | null>(null);
  const [infoZone, setInfoZone] = useState<ZoneDef | null>(null);

  const controlsApiRef = useRef<{
    focusZone: (id: string) => void;
    setCutMode: () => void;
    setExtMode: () => void;
    toggleLabels: () => void;
    toggleSpin: () => void;
    resetView: () => void;
  } | null>(null);

  useEffect(() => {
    const app = appRef.current;
    if (!app) return;

    let cancelled = false;
    let rafId = 0;
    let cleanupFn: (() => void) | null = null;

    (async () => {
      const THREE = await import("three");
      const { OrbitControls } = await import("three/examples/jsm/controls/OrbitControls.js");
      const { CSS2DRenderer, CSS2DObject } = await import("three/examples/jsm/renderers/CSS2DRenderer.js");

      if (cancelled) return;

      const W = 200;
      const D = 100;
      const H = 18;

      const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      app.appendChild(renderer.domElement);

      const labelR = new CSS2DRenderer();
      labelR.setSize(window.innerWidth, window.innerHeight);
      Object.assign(labelR.domElement.style, {
        position: "absolute",
        top: "0px",
        left: "0px",
        pointerEvents: "none",
      });
      app.appendChild(labelR.domElement);

      const scene = new THREE.Scene();
      scene.background = new THREE.Color("#dfe8ea");
      scene.fog = new THREE.Fog("#dfe8ea", 420, 900);

      const camera = new THREE.PerspectiveCamera(38, window.innerWidth / window.innerHeight, 1, 3000);
      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.maxPolarAngle = Math.PI * 0.47;
      controls.minDistance = 25;
      controls.maxDistance = 650;

      scene.add(new THREE.HemisphereLight("#ffffff", "#b9ad97", 1.15));
      const sun = new THREE.DirectionalLight("#fff4e5", 2.1);
      sun.position.set(-160, 260, -140);
      sun.castShadow = true;
      sun.shadow.mapSize.set(2048, 2048);
      Object.assign(sun.shadow.camera, {
        left: -200,
        right: 200,
        top: 160,
        bottom: -160,
        near: 50,
        far: 700,
      });
      sun.shadow.bias = -0.0004;
      sun.target.position.set(100, 0, 50);
      scene.add(sun, sun.target);

      const matCache: Record<string, InstanceType<typeof THREE.MeshStandardMaterial>> = {};
      const M = (c: string, o: Record<string, unknown> = {}) => {
        const k = c + JSON.stringify(o);
        return (matCache[k] ||= new THREE.MeshStandardMaterial({
          color: c,
          roughness: 0.75,
          metalness: 0.02,
          ...o,
        }));
      };
      const boxG = new THREE.BoxGeometry(1, 1, 1);

      function box(
        x: number,
        y: number,
        z: number,
        w: number,
        h: number,
        d: number,
        mat: string | InstanceType<typeof THREE.Material>,
        parent: InstanceType<typeof THREE.Object3D> = scene,
        shadow = true
      ) {
        const m = new THREE.Mesh(boxG, typeof mat === "string" ? M(mat) : mat);
        m.scale.set(w, h, d);
        m.position.set(x + w / 2, y + h / 2, z + d / 2);
        m.castShadow = shadow;
        m.receiveShadow = true;
        parent.add(m);
        return m;
      }

      function cyl(
        x: number,
        y: number,
        z: number,
        r: number,
        h: number,
        mat: string | InstanceType<typeof THREE.Material>,
        parent: InstanceType<typeof THREE.Object3D> = scene,
        seg = 16,
        r2?: number
      ) {
        const m = new THREE.Mesh(
          new THREE.CylinderGeometry(r, r2 ?? r, h, seg),
          typeof mat === "string" ? M(mat) : mat
        );
        m.position.set(x, y + h / 2, z);
        m.castShadow = true;
        m.receiveShadow = true;
        parent.add(m);
        return m;
      }

      function textTex(
        lines: string[],
        { w = 1024, h = 256, bg = "#1F2A24", fg = "#ffffff", accent = "#D9822B", size = 92 } = {}
      ) {
        const c = document.createElement("canvas");
        c.width = w;
        c.height = h;
        const g = c.getContext("2d")!;
        g.fillStyle = bg;
        g.fillRect(0, 0, w, h);
        g.textAlign = "center";
        g.textBaseline = "middle";
        lines.forEach((l, i) => {
          g.fillStyle = i === 0 ? fg : accent;
          g.font = `${i === 0 ? 700 : 600} ${i === 0 ? size : size * 0.55}px Inter, Arial, sans-serif`;
          g.fillText(l, w / 2, h / 2 + (lines.length === 1 ? 0 : i === 0 ? -size * 0.3 : size * 0.55));
        });
        const t = new THREE.CanvasTexture(c);
        t.colorSpace = THREE.SRGBColorSpace;
        t.anisotropy = 8;
        return t;
      }

      const rand = (() => {
        let s = 7;
        return () => (s = (s * 16807) % 2147483647) / 2147483647;
      })();
      const pick = <T,>(a: T[]): T => a[Math.floor(rand() * a.length)];

      // Site
      box(-140, -0.6, -120, 480, 0.5, 330, M("#cfd6cf"), scene, false);
      box(-60, -0.3, -75, 330, 0.3, 72, M("#5b5f61", { roughness: 0.95 }), scene, false);
      box(-20, -0.3, 100, 260, 0.3, 50, M("#5b5f61", { roughness: 0.95 }), scene, false);
      box(-10, -0.2, -12, 220, 0.25, 12, M("#d8d3c8"), scene, false);
      for (let i = 0; i < 26; i++) {
        box(-45 + i * 11, -0.12, -60, 0.6, 0.05, 18, M("#f2f2ee"), scene, false);
        box(-45 + i * 11, -0.12, -36, 0.6, 0.05, 18, M("#f2f2ee"), scene, false);
      }
      for (let i = 0; i < 18; i++) {
        const x = i < 9 ? -45 + i * 34 : -130;
        const z = i < 9 ? -82 : -60 + (i - 9) * 20;
        cyl(x, 0, z, 0.8, 7, "#7a5a3d");
        const t = new THREE.Mesh(
          new THREE.SphereGeometry(6 + rand() * 2, 14, 10),
          M(pick(["#6f9a5b", "#5f8c51", "#7fa865"]))
        );
        t.position.set(x, 12, z);
        t.castShadow = true;
        scene.add(t);
      }

      // Pylon sign
      box(220, 0, -70, 2, 16, 2, "#1F2A24");
      box(238, 0, -70, 2, 16, 2, "#1F2A24");
      const pylon = new THREE.Mesh(
        new THREE.PlaneGeometry(26, 9),
        new THREE.MeshStandardMaterial({
          map: textTex(["Rhema Community", "MARKET HUB · FOOD · CLOTHING · PATHWAYS"], { size: 110 }),
        })
      );
      pylon.position.set(230, 18, -70.1);
      pylon.rotation.y = Math.PI;
      scene.add(pylon);
      box(217, 13.5, -70, 26, 9, 1, "#1F2A24");

      // Building shell
      box(0, -0.2, 0, W, 0.4, D, M("#e9e3d6"), scene, false);
      for (const z of ZONE_DEFS) {
        const g = new THREE.Group();
        g.name = z.id;
        scene.add(g);
        box(z.x + 0.3, 0, z.z + 0.3, z.w - 0.6, 0.06, z.d - 0.6, M(z.floor, { roughness: 0.6 }), g, false);
      }

      // Exterior walls
      const extWalls = new THREE.Group();
      scene.add(extWalls);
      const wallM = M("#ece6da");
      const trimM = M("#1F2A24");
      const glassM = new THREE.MeshStandardMaterial({
        color: "#9fc3cf",
        transparent: true,
        opacity: 0.45,
        roughness: 0.1,
        metalness: 0.3,
      });

      function wallRun(x1: number, z1: number, x2: number, z2: number, gaps: { a: number; b: number; glass?: boolean; h?: number }[] = []) {
        const horiz = z1 === z2;
        const len = horiz ? x2 - x1 : z2 - z1;
        let cur = 0;
        const segs = [...gaps].sort((a, b) => a.a - b.a);
        const piece = (a: number, b: number, mat: InstanceType<typeof THREE.Material>, y = 0, h = H) => {
          if (b - a <= 0.01) return;
          if (horiz) box(x1 + a, y, z1 - 0.6, b - a, h, 1.2, mat, extWalls);
          else box(x1 - 0.6, y, z1 + a, 1.2, h, b - a, mat, extWalls);
        };
        for (const s of segs) {
          piece(cur, s.a, wallM);
          if (s.glass) {
            piece(s.a, s.b, glassM, 0, s.h ?? 11);
            piece(s.a, s.b, wallM, s.h ?? 11, H - (s.h ?? 11));
          } else {
            piece(s.a, s.b, wallM, s.h ?? 12, H - (s.h ?? 12));
          }
          cur = s.b;
        }
        piece(cur, len, wallM);
      }

      wallRun(0, 0, W, 0, [
        { a: 8, b: 74, glass: true },
        { a: 92, b: 108, glass: true, h: 12 },
        { a: 140, b: 196, glass: true },
      ]);
      wallRun(0, D, W, D, [
        { a: 118, b: 132, h: 12 },
        { a: 142, b: 156, h: 12 },
        { a: 166, b: 180, h: 12 },
      ]);
      wallRun(0, 0, 0, D);
      wallRun(W, 0, W, D);

      const trim = box(-0.8, H, -0.8, W + 1.6, 1.4, 1.6, trimM, extWalls);
      const canopy = box(88, 12.5, -8, 24, 0.8, 8, M("#D9822B"), extWalls);
      const facade = new THREE.Mesh(
        new THREE.PlaneGeometry(64, 4.2),
        new THREE.MeshStandardMaterial({
          map: textTex(["RHEMA COMMUNITY MARKET HUB"], { w: 2048, h: 140, size: 96, bg: "#1F2A24" }),
        })
      );
      facade.position.set(100, 15.2, -0.75);
      facade.rotation.y = Math.PI;
      extWalls.add(facade);

      const roof = new THREE.Group();
      scene.add(roof);
      box(0, H, 0, W, 0.6, D, M("#b9b6ae"), roof);
      for (let i = 0; i < 6; i++) {
        box(20 + i * 30, H + 0.6, 30 + (i % 2) * 30, 8, 4, 6, M("#9ea2a3"), roof);
      }

      // Interior partitions
      const partM = M("#f7f3ea");
      function part(x1: number, z1: number, x2: number, z2: number, gaps: { a: number; b: number }[] = [], h = 10) {
        const horiz = z1 === z2;
        const len = horiz ? x2 - x1 : z2 - z1;
        let cur = 0;
        for (const g of [...gaps, { a: len, b: len }].sort((a, b) => a.a - b.a)) {
          if (g.a - cur > 0.01) {
            if (horiz) box(x1 + cur, 0, z1 - 0.25, g.a - cur, h, 0.5, partM);
            else box(x1 - 0.25, 0, z1 + cur, 0.5, h, g.a - cur, partM);
          }
          cur = g.b;
        }
      }
      part(0, 75, W, 75, [{ a: 30, b: 40 }, { a: 100, b: 110 }, { a: 160, b: 168 }]);
      part(80, 0, 80, 75, [{ a: 10, b: 40 }]);
      part(133.3, 0, 133.3, 75, [{ a: 6, b: 14 }, { a: 30, b: 36 }, { a: 55, b: 61 }]);
      part(133.3, 22.5, W, 22.5, [{ a: 8, b: 14 }]);
      part(133.3, 45, W, 45, [{ a: 8, b: 14 }]);

      // People & carts
      const skin = ["#8d5524", "#c68642", "#e0ac69", "#f1c27d", "#5c3a21", "#a86f45"];
      const shirts = ["#2f5d8a", "#D9822B", "#7a3b5e", "#3f7a5a", "#c94c4c", "#e2c044", "#4a4a4a", "#6d8fb3", "#9b6b3d"];
      function person(x: number, z: number, s = 1) {
        const g = new THREE.Group();
        const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.85 * s, 2.6 * s, 4, 10), M(pick(shirts)));
        body.position.y = 2.75 * s;
        body.castShadow = true;
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.6 * s, 14, 10), M(pick(skin)));
        head.position.y = 5.2 * s;
        head.castShadow = true;
        g.add(body, head);
        g.position.set(x, 0, z);
        scene.add(g);
      }
      function cart(x: number, z: number) {
        box(x, 0.8, z, 2, 2, 3, M("#c9ced1", { metalness: 0.6, roughness: 0.3 }));
        box(x, 0, z, 2, 0.8, 0.2, "#555");
      }

      // Food Market
      const prod = ["#d94f3b", "#f2b134", "#4f8a3c", "#2e6fb5", "#e8e2d0", "#a3442f", "#f39c3c", "#6e3b8a", "#3c9d9b"];
      const coolerGlass = new THREE.MeshStandardMaterial({
        color: "#cfe8f2",
        transparent: true,
        opacity: 0.5,
        roughness: 0.05,
        metalness: 0.2,
        emissive: "#cfe8f2",
        emissiveIntensity: 0.25,
      });
      for (let i = 0; i < 6; i++) {
        const z = 12 + i * 9.5;
        box(1, 0, z, 3.5, 7, 9, "#f4f6f7");
        box(4.4, 0.6, z + 0.4, 0.1, 6, 8.2, coolerGlass, scene, false);
        for (let r = 0; r < 4; r++) box(2, 1 + r * 1.5, z + 0.6, 2.2, 0.9, 7.8, M(pick(prod)), scene, false);
      }
      for (let i = 0; i < 7; i++) {
        const x = 6 + i * 10;
        box(x, 0, 70, 9, 3.6, 4, "#f4f6f7");
        box(x + 0.4, 3.6, 70.4, 8.2, 0.12, 3.2, coolerGlass, scene, false);
      }
      for (let a = 0; a < 5; a++) {
        const x = 13 + a * 9.5;
        for (let s = 0; s < 3; s++) {
          const z = 18 + s * 15;
          box(x, 0, z, 3.2, 6.5, 13, "#ded8cc");
          for (let lvl = 0; lvl < 4; lvl++) {
            for (let side = 0; side < 2; side++) {
              for (let k = 0; k < 4; k++) {
                box(
                  x + (side ? 3.0 : -0.25),
                  0.6 + lvl * 1.5,
                  z + 0.3 + k * 3.15,
                  0.45,
                  1.05,
                  3,
                  M(pick(prod)),
                  scene,
                  false
                );
              }
            }
          }
        }
        box(x - 0.2, 7.2, 30, 3.6, 1.6, 0.3, M("#1F2A24"));
      }
      for (let t = 0; t < 6; t++) {
        const x = 61 + (t % 2) * 9;
        const z = 20 + Math.floor(t / 2) * 14;
        box(x, 0, z, 7, 3, 10, "#a77b52");
        for (let k = 0; k < 6; k++) {
          const m = new THREE.Mesh(
            new THREE.SphereGeometry(1.4, 10, 8),
            M(pick(["#d94f3b", "#f2b134", "#4f8a3c", "#f39c3c", "#7cb342", "#8e2c48"]))
          );
          m.scale.y = 0.55;
          m.position.set(x + 1.8 + (k % 2) * 3.4, 3.4, z + 1.6 + Math.floor(k / 2) * 3.4);
          m.castShadow = true;
          scene.add(m);
        }
      }
      for (let c = 0; c < 3; c++) {
        const x = 46 + c * 9;
        box(x, 0, 6, 2.6, 3.2, 8, "#1F2A24");
        box(x, 3.2, 6, 2.6, 0.2, 8, "#D9822B");
        box(x + 0.6, 3.4, 12, 1.2, 1.3, 0.2, "#333");
        cyl(x + 1.3, 6, 7, 0.08, 3, "#999");
        box(x + 0.4, 8.8, 6.6, 1.8, 1.2, 0.2, "#D9822B");
      }
      for (let i = 0; i < 4; i++) cart(76 - i * 2.4, 3);

      // Clothing Market
      const fab = ["#2f5d8a", "#b84a62", "#e2c044", "#3f7a5a", "#8a8f99", "#1f2a24", "#d97f5b", "#7a5c9e", "#c9b79c", "#5a7fa8"];
      for (let r = 0; r < 3; r++) {
        for (let s = 0; s < 3; s++) {
          const x = 88 + s * 13;
          const z = 20 + r * 14;
          cyl(x, 0, z, 0.15, 5.2, "#888");
          cyl(x + 9, 0, z, 0.15, 5.2, "#888");
          const rod = box(x, 5, z - 0.1, 9, 0.2, 0.2, "#999");
          rod.castShadow = false;
          for (let k = 0; k < 14; k++) {
            box(x + 0.3 + k * 0.62, 1.8, z - 1.1, 0.5, 3.2, 2.2, M(pick(fab)), scene, false);
          }
        }
      }
      for (let i = 0; i < 3; i++) {
        const x = 95 + i * 13;
        const z = 9;
        cyl(x, 0, z, 0.2, 4.8, "#888");
        const ring = new THREE.Mesh(new THREE.TorusGeometry(2.8, 0.12, 6, 24), M("#999"));
        ring.rotation.x = Math.PI / 2;
        ring.position.set(x, 4.6, z);
        scene.add(ring);
        for (let k = 0; k < 14; k++) {
          const a = (k / 14) * Math.PI * 2;
          const g = box(0, 0, 0, 0.5, 3, 1.8, M(pick(fab)), scene, false);
          g.position.set(x + Math.cos(a) * 2.8, 3, z + Math.sin(a) * 2.8);
          g.rotation.y = -a;
        }
      }
      for (let f = 0; f < 4; f++) {
        const x = 89 + f * 10;
        box(x, 0, 64, 0.4, 8, 10, partM);
        box(x + 9.6, 0, 64, 0.4, 8, 10, partM);
        box(x + 0.4, 1, 64, 9.2, 7, 0.3, M(pick(["#D9822B", "#1F2A24", "#b84a62", "#3f7a5a"])), scene, false);
      }
      box(84, 8, 64, 48, 1.2, 0.3, M("#1F2A24"));
      for (let i = 0; i < 5; i++) {
        box(129, 0, 14 + i * 9, 3.6, 7, 8, "#ded8cc");
        for (let l = 0; l < 4; l++) {
          box(128.7, 0.7 + l * 1.6, 14.4 + i * 9, 0.4, 0.9, 7.2, M(pick(fab)), scene, false);
        }
      }
      box(94, 0, 5, 12, 3.6, 3, "#1F2A24");
      box(94, 3.6, 5, 12, 0.25, 3, "#D9822B");
      const welcome = new THREE.Mesh(
        new THREE.PlaneGeometry(12, 1.8),
        new THREE.MeshStandardMaterial({ map: textTex(["WELCOME"], { w: 512, h: 80, size: 54 }) })
      );
      welcome.position.set(100, 2.1, 4.9);
      welcome.rotation.y = Math.PI;
      scene.add(welcome);

      // Pathways Hub + pharmacy
      for (let d = 0; d < 4; d++) {
        const x = 139 + d * 9;
        box(x, 0, 9, 6, 2.6, 3.4, "#f7f3ea");
        box(x + 2.2, 2.6, 10.6, 1.6, 1.3, 0.2, "#222");
        box(x + 2, 0, 13.6, 2, 1.6, 2, "#2f5d8a");
        box(x + 2, 0, 5.6, 2, 1.6, 2, "#9cc7bc");
        if (d < 3) box(x + 7.2, 0, 4, 0.3, 6, 12, M("#cfe0dc"));
      }
      box(160, 0, 17, 0.4, 9, 5.5, partM);
      box(160.4, 0, 17, 12, 9, 0.4, partM);
      box(164, 0, 18.5, 5, 2.5, 3, "#a77b52");
      box(178.5, 0, 1, 0.4, 10, 21, partM);
      box(181, 0, 8, 2.6, 3.8, 12, "#ffffff");
      box(181, 3.8, 8, 2.6, 0.2, 12, "#3c9d9b");
      for (let s = 0; s < 3; s++) {
        box(195.5, 0, 3 + s * 6.4, 3.5, 8, 6, "#f4f6f7");
        for (let l = 0; l < 5; l++) {
          box(
            195.2,
            0.6 + l * 1.5,
            3.4 + s * 6.4,
            0.4,
            0.8,
            5.2,
            M(pick(["#ffffff", "#e8f1f2", "#d94f3b", "#2e6fb5", "#3c9d9b"])),
            scene,
            false
          );
        }
      }
      const rxSign = new THREE.Mesh(
        new THREE.PlaneGeometry(14, 2.2),
        new THREE.MeshStandardMaterial({
          map: textTex(["COMMUNITY PHARMACY"], { w: 1024, h: 160, size: 80, bg: "#3c9d9b" }),
        })
      );
      rxSign.position.set(178.2, 8.4, 11);
      rxSign.rotation.y = -Math.PI / 2;
      scene.add(rxSign);
      const crossM = M("#2fa84f", { emissive: "#2fa84f", emissiveIntensity: 0.4 });
      const extOnly = [
        box(188.8, 11.2, -0.85, 1.2, 4, 0.3, crossM, extWalls),
        box(187.4, 12.6, -0.85, 4, 1.2, 0.3, crossM, extWalls),
      ];

      // Community Kitchen
      box(136, 0, 41, 60, 3.4, 3.4, M("#c9ced1", { metalness: 0.55, roughness: 0.35 }));
      box(136, 7.5, 42.5, 60, 2.5, 2, M("#c9ced1", { metalness: 0.55, roughness: 0.35 }));
      for (let i = 0; i < 4; i++) box(140 + i * 14, 3.4, 41.6, 3, 0.3, 2.2, "#333");
      box(150, 0, 31, 26, 3.4, 5, M("#c9ced1", { metalness: 0.5, roughness: 0.35 }));
      for (let t = 0; t < 3; t++) box(140 + t * 18, 0, 25, 12, 2.6, 3.6, "#a77b52");

      // Support
      box(160, 0, 45, 0.4, 9, 30, partM);
      box(180, 0, 45, 0.4, 9, 30, partM);
      box(160, 0, 60, 20, 9, 0.4, partM);
      box(137, 0, 66, 14, 2.4, 4, "#3f7a5a");
      box(137, 0, 62, 4, 2.4, 4, "#3f7a5a");
      box(143, 0, 58, 6, 1.6, 4, "#a77b52");
      for (let l = 0; l < 6; l++) box(136 + l * 3.2, 0, 47, 3, 7, 2, "#8a8f99");
      for (let o = 0; o < 2; o++) {
        box(163, 0, 49 + o * 14, 7, 2.6, 3.4, "#f7f3ea");
        box(165, 0, 53 + o * 14, 2, 1.6, 2, "#2f5d8a");
      }
      box(184, 0.05, 50, 12, 0.15, 12, M("#e2c044"), scene, false);
      box(186, 0, 64, 8, 2, 5, "#b84a62");
      for (let k = 0; k < 6; k++) {
        box(
          185 + (k % 3) * 3.5,
          0.2,
          52 + Math.floor(k / 3) * 4,
          1.4,
          1.4,
          1.4,
          M(pick(["#d94f3b", "#2e6fb5", "#4f8a3c", "#f2b134"]))
        );
      }

      // Warehouse
      const upr = M("#2e5c8a");
      const beam = M("#D9822B");
      for (let r = 0; r < 3; r++) {
        const z = 80 + r * 6.5;
        const x0 = 52;
        const len = 60;
        for (let u = 0; u <= 6; u++) box(x0 + u * 10, 0, z, 0.4, 15, 4, upr);
        for (let l = 0; l < 3; l++) box(x0, 4 + l * 5, z, len, 0.4, 4, beam);
        for (let b = 0; b < 6; b++) {
          for (let l = 0; l < 3; l++) {
            box(
              x0 + b * 10 + 1.5,
              l * 5 + (l ? 4.4 : 0.3),
              z + 0.4,
              7,
              3,
              3.2,
              M(pick(["#c8a46e", "#b48a55", "#d6b88a", "#e6dccb"]))
            );
          }
        }
      }
      box(3, 0, 78, 22, 12, 18, "#f0f2f3");
      box(27, 0, 78, 18, 12, 18, "#e3eef3");
      const cf = new THREE.Mesh(
        new THREE.PlaneGeometry(36, 2.6),
        new THREE.MeshStandardMaterial({
          map: textTex(["COOLER          FREEZER"], { w: 1400, h: 100, size: 62, bg: "#2e5c8a" }),
        })
      );
      cf.position.set(24, 9.5, 77.9);
      cf.rotation.y = Math.PI;
      scene.add(cf);
      for (let t = 0; t < 3; t++) box(120 + t * 14, 0, 82, 10, 3, 5, "#a77b52");
      const fork = new THREE.Group();
      scene.add(fork);
      box(165, 0, 85, 5, 3, 7, M("#e2b222"), fork);
      box(165.5, 3, 87, 4, 4, 3, M("#333"), fork);
      box(165.6, 0, 82, 0.4, 7, 3, M("#555"), fork);
      box(169, 0, 82, 0.4, 7, 3, M("#555"), fork);
      for (let p = 0; p < 5; p++) {
        box(178 + (p % 3) * 6, 0, 80 + Math.floor(p / 3) * 8, 4.5, 3 + rand() * 2, 4.5, "#c8a46e");
      }

      // Vehicles
      const truckSide = textTex(["Rhema Community Market Hub", "Refrigerated · Food rescue"], {
        w: 1024,
        h: 300,
        size: 74,
        bg: "#ffffff",
        fg: "#1F2A24",
      });
      function truck(x: number, z: number) {
        const g = new THREE.Group();
        g.position.set(x, 0, z);
        scene.add(g);
        box(-4, 2, 0, 8, 10, 22, M("#ffffff"), g);
        box(-4, 12, 0, 8, 0.3, 22, M("#e6e6e6"), g);
        box(-3.8, 2, 22, 7.6, 7, 7, M("#D9822B"), g);
        box(-3.4, 5.8, 28.9, 6.8, 2.6, 0.2, glassM, g);
        box(-4, 9.2, 4, 2.4, 2, 4, M("#9aa"), g);
        for (const wx of [-4.2, 3.2]) {
          for (const wz of [4, 9, 25]) {
            const w = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 1, 16), M("#222"));
            w.rotation.z = Math.PI / 2;
            w.position.set(wx + 0.5, 1.6, wz);
            w.castShadow = true;
            g.add(w);
          }
        }
        for (const s of [-1, 1]) {
          const p = new THREE.Mesh(new THREE.PlaneGeometry(20, 6), new THREE.MeshStandardMaterial({ map: truckSide }));
          p.position.set(s * 4.06, 7.5, 11);
          p.rotation.y = (s * Math.PI) / 2;
          g.add(p);
        }
      }
      truck(125, 101);
      truck(149, 101);

      const van = new THREE.Group();
      van.position.set(176, 0, -30);
      scene.add(van);
      box(-3.5, 1.4, -9, 7, 8, 18, M("#3c9d9b"), van);
      box(-3.2, 5, 8.9, 6.4, 2.6, 0.2, glassM, van);
      for (const wx of [-3.6, 3.6]) {
        for (const wz of [-5, 5]) {
          const w = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 1, 16), M("#222"));
          w.rotation.z = Math.PI / 2;
          w.position.set(wx, 1.4, wz);
          van.add(w);
        }
      }
      const vanTex = textTex(["Pathways Mobile", "Rhema Community Market Hub"], {
        w: 1024,
        h: 300,
        size: 96,
        bg: "#3c9d9b",
      });
      for (const s of [-1, 1]) {
        const p = new THREE.Mesh(new THREE.PlaneGeometry(15, 4.4), new THREE.MeshStandardMaterial({ map: vanTex }));
        p.position.set(s * 3.56, 5.2, -1.2);
        p.rotation.y = (s * Math.PI) / 2;
        van.add(p);
      }
      for (let i = 0; i < 9; i++) {
        const c = new THREE.Group();
        c.position.set(-40 + i * 11 + (i > 4 ? 22 : 0), 0, i % 2 ? -52 : -44);
        scene.add(c);
        box(
          -2.6,
          0.8,
          -6,
          5.2,
          2.6,
          12,
          M(pick(["#8a8f99", "#c94c4c", "#2f5d8a", "#e8e8e8", "#333", "#6d8fb3"])),
          c
        );
        box(-2.3, 3.4, -3, 4.6, 2, 6, glassM, c);
      }

      // People
      [
        [20, 26], [30, 40], [40, 52], [66, 30], [70, 47], [55, 14], [10, 60], [36, 64],
        [92, 26], [108, 30], [120, 22], [100, 12], [97, 3], [104, 46], [143, 15], [152, 6],
        [170, 12], [184, 16], [190, 10], [150, 28], [160, 29], [147, 54], [189, 56], [62, 84],
        [140, 90], [155, 80], [100, -8], [96, -16], [182, -26],
      ].forEach(([x, z]) => person(x, z));

      // Labels
      const labels: InstanceType<typeof CSS2DObject>[] = [];
      function makeLabel(html: string, x: number, y: number, z: number, cls = "lbl", onClick?: () => void) {
        const el = document.createElement("div");
        el.className = cls;
        el.innerHTML = html;
        if (onClick) el.addEventListener("click", onClick);
        const o = new CSS2DObject(el);
        o.position.set(x, y, z);
        scene.add(o);
        labels.push(o);
        return o;
      }

      let curMode: "cut" | "ext" = "cut";
      let curLabelsOn = true;

      let tween: {
        p0: InstanceType<typeof THREE.Vector3>;
        t0: InstanceType<typeof THREE.Vector3>;
        p1: InstanceType<typeof THREE.Vector3>;
        t1: InstanceType<typeof THREE.Vector3>;
        start: number;
        ms: number;
      } | null = null;

      function flyTo(pos: InstanceType<typeof THREE.Vector3>, target: InstanceType<typeof THREE.Vector3>, ms = 1100) {
        tween = {
          p0: camera.position.clone(),
          t0: controls.target.clone(),
          p1: pos,
          t1: target,
          start: performance.now(),
          ms,
        };
      }

      const VIEWS = {
        home: [new THREE.Vector3(-45, 175, -175), new THREE.Vector3(142, 0, 50)] as const,
        ext: [new THREE.Vector3(45, 85, -240), new THREE.Vector3(145, 6, 40)] as const,
      };

      function applyMode(m: "cut" | "ext", lblOn = curLabelsOn) {
        curMode = m;
        setMode(m);
        roof.visible = m === "ext";
        extWalls.scale.y = m === "ext" ? 1 : 0.22;
        for (const o of [facade, canopy, trim, ...extOnly]) o.visible = m === "ext";
        for (const o of labels) {
          o.visible =
            lblOn &&
            (m === "cut" ||
              (o.element.classList.contains("sm") && /Mobile|entrance/.test(o.element.textContent || "")));
        }
      }

      function focusZone(id: string) {
        const z = ZONE_DEFS.find((v) => v.id === id);
        if (!z) return;
        applyMode("cut");
        const c = new THREE.Vector3(z.x + z.w / 2, 0, z.z + z.d / 2);
        const span = Math.max(z.w, z.d);
        flyTo(new THREE.Vector3(c.x - span * 0.55, span * 0.95 + 30, c.z - span * 1.05 - 25), c);
        setActiveZoneId(id);
        setInfoZone(z);
      }

      for (const z of ZONE_DEFS) {
        makeLabel(
          `${z.name}<b>${z.sq.toLocaleString()} sq ft</b>`,
          z.x + z.w / 2,
          14,
          z.z + z.d / 2,
          "lbl",
          () => focusZone(z.id)
        );
      }
      makeLabel("Community pharmacy", 189, 11, 11, "lbl sm");
      makeLabel("Main entrance · Welcome desk", 100, 9, -3, "lbl sm");
      makeLabel("Checkout", 56, 10, 9, "lbl sm");
      makeLabel("Fitting rooms", 108, 11, 69, "lbl sm");
      makeLabel("Loading dock", 150, 16, 110, "lbl sm");
      makeLabel("Pathways Mobile", 176, 13, -30, "lbl sm");

      camera.position.copy(VIEWS.home[0]);
      controls.target.copy(VIEWS.home[1]);
      controls.update();
      applyMode("cut");

      controlsApiRef.current = {
        focusZone,
        setCutMode: () => {
          applyMode("cut");
          flyTo(VIEWS.home[0], VIEWS.home[1]);
        },
        setExtMode: () => {
          applyMode("ext");
          setInfoZone(null);
          flyTo(VIEWS.ext[0], VIEWS.ext[1]);
        },
        toggleLabels: () => {
          curLabelsOn = !curLabelsOn;
          setLabelsOn(curLabelsOn);
          applyMode(curMode, curLabelsOn);
        },
        toggleSpin: () => {
          controls.autoRotate = !controls.autoRotate;
          controls.autoRotateSpeed = 0.6;
          setSpinOn(controls.autoRotate);
        },
        resetView: () => {
          setInfoZone(null);
          setActiveZoneId(null);
          applyMode("cut");
          flyTo(VIEWS.home[0], VIEWS.home[1]);
        },
      };

      const onResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
        labelR.setSize(window.innerWidth, window.innerHeight);
      };
      window.addEventListener("resize", onResize);

      const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
      const loop = (now: number) => {
        if (tween) {
          const t = Math.min(1, (now - tween.start) / tween.ms);
          const e = ease(t);
          camera.position.lerpVectors(tween.p0, tween.p1, e);
          controls.target.lerpVectors(tween.t0, tween.t1, e);
          if (t >= 1) tween = null;
        }
        controls.update();
        renderer.render(scene, camera);
        labelR.render(scene, camera);
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
      setLoading(false);

      cleanupFn = () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener("resize", onResize);
        controls.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === app) app.removeChild(renderer.domElement);
        if (labelR.domElement.parentNode === app) app.removeChild(labelR.domElement);
      };
    })();

    return () => {
      cancelled = true;
      if (cleanupFn) cleanupFn();
    };
  }, []);

  return (
    <>
      <Head>
        <title>Rhema Community Market Hub — 3D Concept Model</title>
        <meta name="viewport" content="width=device-width,initial-scale=1" />
      </Head>

      <style jsx global>{`
        :root {
          --ink: #1f2a24;
          --orange: #d9822b;
          --cream: #f5f0e8;
          --card: #fffdf8;
          --muted: #6b6a63;
          --line: #e4dccd;
        }
        * {
          box-sizing: border-box;
        }
        html,
        body {
          margin: 0;
          height: 100%;
          background: var(--cream);
          font-family: Inter, system-ui, Arial, sans-serif;
          color: var(--ink);
          overflow: hidden;
        }
        #app {
          position: fixed;
          inset: 0;
        }
        canvas {
          display: block;
        }
        #panel {
          position: absolute;
          top: 16px;
          left: 16px;
          width: 300px;
          max-height: calc(100% - 32px);
          overflow: auto;
          background: rgba(255, 253, 248, 0.96);
          border: 1px solid var(--line);
          border-radius: 14px;
          box-shadow: 0 8px 30px rgba(31, 42, 36, 0.12);
          padding: 18px 18px 14px;
        }
        .kicker {
          font-size: 11px;
          letter-spacing: 0.12em;
          font-weight: 700;
          color: #a35a17;
          text-transform: uppercase;
        }
        #panel h1 {
          font-size: 20px;
          line-height: 1.2;
          margin: 6px 0 4px;
          font-weight: 700;
        }
        .sub {
          font-size: 13px;
          color: var(--muted);
          margin: 0 0 14px;
          line-height: 1.45;
        }
        .seg {
          display: flex;
          background: #efe8db;
          border-radius: 10px;
          padding: 3px;
          margin-bottom: 12px;
        }
        .seg button {
          flex: 1;
          border: 0;
          background: transparent;
          padding: 8px 6px;
          border-radius: 8px;
          font: 600 13px Inter, Arial;
          color: var(--ink);
          cursor: pointer;
        }
        .seg button.on {
          background: var(--ink);
          color: #fff;
        }
        .zones {
          list-style: none;
          padding: 0;
          margin: 0 0 12px;
        }
        .zones li {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px 8px;
          border-radius: 9px;
          cursor: pointer;
          font-size: 13.5px;
        }
        .zones li:hover,
        .zones li.on {
          background: #f3ebdd;
        }
        .sw {
          width: 14px;
          height: 14px;
          border-radius: 4px;
          flex: none;
          border: 1px solid rgba(0, 0, 0, 0.08);
        }
        .zones .nm {
          flex: 1;
          font-weight: 600;
        }
        .zones .sq {
          color: var(--muted);
          font-size: 12.5px;
          font-variant-numeric: tabular-nums;
        }
        .row3d {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }
        .btn3d {
          border: 1px solid var(--line);
          background: #fff;
          border-radius: 9px;
          padding: 7px 10px;
          font: 500 12.5px Inter, Arial;
          color: var(--ink);
          cursor: pointer;
        }
        .btn3d.on {
          border-color: var(--orange);
          background: #fbeedf;
        }
        .note {
          font-size: 11.5px;
          color: var(--muted);
          line-height: 1.45;
          margin: 12px 0 0;
          border-top: 1px solid var(--line);
          padding-top: 10px;
        }
        #info {
          position: absolute;
          right: 16px;
          bottom: 16px;
          width: 330px;
          background: rgba(31, 42, 36, 0.95);
          color: #fff;
          border-radius: 14px;
          padding: 16px 18px;
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.2);
          transition: opacity 0.25s, transform 0.25s;
        }
        #info.hide {
          opacity: 0;
          transform: translateY(10px);
          pointer-events: none;
        }
        #info .kicker {
          color: #f0a55a;
        }
        #info h2 {
          font-size: 18px;
          margin: 4px 0 6px;
          color: #fff;
        }
        #info p {
          font-size: 13px;
          line-height: 1.5;
          margin: 0 0 8px;
          color: #e9e5dc;
        }
        #info ul {
          margin: 0;
          padding-left: 18px;
          font-size: 12.5px;
          line-height: 1.55;
          color: #e9e5dc;
        }
        #info .x {
          position: absolute;
          top: 10px;
          right: 12px;
          background: none;
          border: 0;
          color: #cfc9bc;
          font-size: 18px;
          cursor: pointer;
        }
        .lbl {
          font: 600 12px Inter, Arial;
          color: var(--ink);
          background: rgba(255, 253, 248, 0.95);
          border: 1px solid var(--line);
          padding: 4px 8px;
          border-radius: 999px;
          white-space: nowrap;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
          pointer-events: auto;
        }
        .lbl b {
          color: #a35a17;
          font-weight: 600;
          margin-left: 4px;
        }
        .lbl.sm {
          font-size: 10.5px;
          padding: 2px 7px;
          background: rgba(31, 42, 36, 0.85);
          color: #fff;
          border-color: transparent;
        }
        #hint {
          position: absolute;
          bottom: 16px;
          left: 50%;
          transform: translateX(-50%);
          font-size: 12px;
          color: var(--muted);
          background: rgba(255, 253, 248, 0.9);
          padding: 6px 12px;
          border-radius: 999px;
          border: 1px solid var(--line);
        }
        #loading {
          position: absolute;
          inset: 0;
          display: grid;
          place-items: center;
          font-size: 14px;
          color: var(--muted);
        }
        @media (max-width: 760px) {
          #panel {
            width: auto;
            right: 12px;
            left: 12px;
            top: 12px;
            max-height: 46%;
            padding: 14px;
          }
          #info {
            left: 12px;
            right: 12px;
            width: auto;
            bottom: 12px;
          }
          #hint {
            display: none;
          }
        }
      `}</style>

      <div id="app" ref={appRef} />
      {loading && <div id="loading">Loading the 3-D model…</div>}

      <div id="panel">
        <Link
          id="back"
          href="/foodbank/market-hub"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            minHeight: "40px",
            padding: "0 14px",
            margin: "0 0 14px",
            borderRadius: "9px",
            background: "#155196",
            color: "#fff",
            fontWeight: 600,
            fontSize: "13.5px",
            textDecoration: "none",
          }}
        >
          ← Back to the Market Hub page
        </Link>
        <div className="kicker">Concept model · North York</div>
        <h1>Rhema Community Market Hub</h1>
        <p className="sub">
          A 20,000 sq ft food and clothing market with a Pathways Hub, under one roof. Drag to rotate, scroll or pinch
          to zoom.
        </p>
        <div className="seg" role="tablist">
          <button
            type="button"
            className={mode === "cut" ? "on" : ""}
            onClick={() => controlsApiRef.current?.setCutMode()}
          >
            Inside (cutaway)
          </button>
          <button
            type="button"
            className={mode === "ext" ? "on" : ""}
            onClick={() => controlsApiRef.current?.setExtMode()}
          >
            Outside
          </button>
        </div>
        <ul className="zones">
          {ZONE_DEFS.map((z) => (
            <li
              key={z.id}
              className={activeZoneId === z.id ? "on" : ""}
              onClick={() => controlsApiRef.current?.focusZone(z.id)}
            >
              <span className="sw" style={{ background: z.sw }} />
              <span className="nm">{z.name}</span>
              <span className="sq">{z.sq.toLocaleString()}</span>
            </li>
          ))}
          <li style={{ cursor: "default" }}>
            <span className="sw" style={{ background: "transparent", border: 0 }} />
            <span className="nm">Total</span>
            <span className="sq">
              <b>20,000 sq ft</b>
            </span>
          </li>
        </ul>
        <div className="row3d">
          <button
            type="button"
            className={`btn3d ${labelsOn ? "on" : ""}`}
            onClick={() => controlsApiRef.current?.toggleLabels()}
          >
            Labels
          </button>
          <button
            type="button"
            className={`btn3d ${spinOn ? "on" : ""}`}
            onClick={() => controlsApiRef.current?.toggleSpin()}
          >
            Auto-rotate
          </button>
          <button type="button" className="btn3d" onClick={() => controlsApiRef.current?.resetView()}>
            Reset view
          </button>
        </div>
        <p className="note">
          Concept massing model for discussion, not an architectural drawing. Zone sizes follow the investment proposal;
          the final layout depends on the building acquired.
        </p>
      </div>

      <div id="info" className={infoZone ? "" : "hide"}>
        <button
          type="button"
          className="x"
          aria-label="Close"
          onClick={() => {
            setInfoZone(null);
            setActiveZoneId(null);
          }}
        >
          ×
        </button>
        <div className="kicker">{infoZone ? `${infoZone.sq.toLocaleString()} sq ft · ${infoZone.k}` : ""}</div>
        <h2>{infoZone?.name}</h2>
        <p>{infoZone?.p}</p>
        <ul>{infoZone?.l.map((item, idx) => <li key={idx}>{item}</li>)}</ul>
      </div>
      <div id="hint">Click a zone name or label to fly there</div>
    </>
  );
}

MarketHub3DPage.getLayout = (page: React.ReactNode) => page;

export default MarketHub3DPage;
