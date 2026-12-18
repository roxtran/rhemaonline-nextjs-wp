import Head from "next/head";
import Link from "next/link";
import React, { useMemo, useState } from "react";
import paths from "paths";

/* Build the Hub: edit these two numbers */
const RATE_PER_SQFT = 625; /* price per square foot of the Hub */
const RAISED_TO_DATE = 0; /* dollars raised so far toward the $1.0M early start */

const ZONES = [
  { name: "Food Market", n: 60, bg: "#6E9BD1" },
  { name: "Warehouse", n: 50, bg: "#3D6FA8" },
  { name: "Clothing Market", n: 40, bg: "#8A6BAE" },
  { name: "Support", n: 20, bg: "#7E8794" },
  { name: "Pathways Hub", n: 15, bg: "#C2A9DC" },
  { name: "Kitchen", n: 15, bg: "#9FC3E3" },
] as const;

const AMOUNTS = [1000, 5000, 25000, 100000, 500000, 1000000] as const;
const FOUNDING = 2500000;

const fmt = (n: number) => "$" + n.toLocaleString("en-CA");
const shortAmt = (a: number) => (a >= 1000000 ? "$" + a / 1000000 + "M" : "$" + a / 1000 + "K");

function MarketHubPage() {
  const [gift, setGift] = useState<number>(100000);
  const [submitted, setSubmitted] = useState(false);

  const cells = useMemo(() => {
    const list: string[] = [];
    ZONES.forEach((z) => {
      for (let k = 0; k < z.n; k++) {
        list.push(z.bg);
      }
    });
    return list;
  }, []);

  const sq = Math.round(gift / RATE_PER_SQFT);
  const giftCells = Math.max(1, Math.round(sq / 100));
  const funded = Math.min(200, Math.floor(RAISED_TO_DATE / RATE_PER_SQFT / 100));
  const isFounding = gift === FOUNDING;
  const pct = sq / 200;
  const share =
    sq >= 20000 ? "the whole building" : (pct >= 1 ? Math.round(pct) : pct.toFixed(1)) + "% of the building";
  const progressPct = Math.min(100, RAISED_TO_DATE / 10000);

  return (
    <>
      <Head>
        <title>Community Market Hub | Rhema Food Bank</title>
        <meta
          name="description"
          content="The Rhema Community Market Hub: food, clothing and a path forward under one roof in North York. Become a founding partner."
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz,wght@6..96,600;6..96,700&family=Montserrat:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </Head>

      <style jsx global>{`
        html {
          scroll-behavior: smooth;
          scroll-padding-top: 120px;
        }
        body {
          margin: 0;
          background: #fff;
        }
        .mh-root a {
          color: #155196;
          text-decoration: none;
        }
        .mh-root a:hover {
          color: #0e3562;
          text-decoration: underline;
        }
        .mh-root .hdr {
          position: sticky;
          top: 0;
          z-index: 20;
          background: rgba(255, 255, 255, 0.82);
          backdrop-filter: saturate(180%) blur(14px);
          -webkit-backdrop-filter: saturate(180%) blur(14px);
        }
        .mh-root .prog {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: #422d58;
          transform-origin: 0 50%;
          transform: scaleX(0);
          z-index: 30;
        }
        .mh-root .zoom {
          overflow: hidden;
          display: block;
        }
        .mh-root .zoom img {
          transition: transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
        }
        .mh-root .zoom:hover img {
          transform: scale(1.04);
        }
        .mh-root .btn {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .mh-root .btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(14, 53, 98, 0.22);
          text-decoration: none;
        }
        .mh-root .tr:hover {
          background: #e8eef4;
        }
        @keyframes mh-grow {
          to {
            transform: scaleX(1);
          }
        }
        @keyframes mh-rise {
          from {
            opacity: 0;
            transform: translateY(28px);
          }
          to {
            opacity: 1;
            transform: none;
          }
        }
        @media (prefers-reduced-motion: no-preference) {
          @supports (animation-timeline: view()) {
            .mh-root .prog {
              animation: mh-grow linear both;
              animation-timeline: scroll(root);
            }
            .mh-root .rv {
              animation: mh-rise linear both;
              animation-timeline: view();
              animation-range: entry 0% entry 90%;
            }
          }
        }
        .mh-root :focus-visible {
          outline: 3px solid #507cb0;
          outline-offset: 2px;
        }
      `}</style>

      <div
        className="mh-root"
        style={{
          fontFamily: "Montserrat, 'Century Gothic', sans-serif",
          color: "#1E2229",
          fontSize: "15px",
          lineHeight: "24px",
        }}
      >
        <div className="prog" aria-hidden="true" />

        {/* Header */}
        <header className="hdr" style={{ borderBottom: "1px solid #E9EAEA" }}>
          <div
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "14px 24px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "16px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <Link href="/" aria-label="Rhema Ministries home" style={{ display: "block", flex: "none" }}>
                <img
                  src="/foodbank/images/rhema-ministries-logo.png"
                  alt="Rhema Ministries"
                  style={{ display: "block", height: "52px", width: "auto" }}
                />
              </Link>
              <div>
                <Link
                  href="/foodbank"
                  style={{
                    display: "block",
                    fontSize: "12px",
                    lineHeight: "16px",
                    fontWeight: 600,
                    letterSpacing: "1px",
                    color: "#5A5D63",
                  }}
                >
                  ← RHEMA FOOD BANK
                </Link>
                <div
                  style={{
                    fontFamily: "'Bodoni Moda', 'Bodoni MT', serif",
                    fontWeight: 700,
                    fontSize: "26px",
                    lineHeight: "30px",
                    color: "#422D58",
                  }}
                >
                  COMMUNITY MARKET HUB
                </div>
              </div>
            </div>
            <nav
              aria-label="Market Hub sections"
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "4px 24px",
                fontSize: "13px",
                fontWeight: 600,
                letterSpacing: "0.6px",
                textTransform: "uppercase",
                alignItems: "center",
              }}
            >
              <a href="#need" style={{ color: "#1E2229" }}>
                Why now
              </a>
              <a href="#model" style={{ color: "#1E2229" }}>
                Step inside
              </a>
              <a href="#build" style={{ color: "#1E2229" }}>
                Build it
              </a>
              <a href="#partner" style={{ color: "#1E2229" }}>
                Partner
              </a>
              <a
                href="#contact"
                className="btn"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: "44px",
                  padding: "0 18px",
                  background: "#422D58",
                  color: "#fff",
                  borderRadius: "2px",
                  textTransform: "none",
                  letterSpacing: 0,
                  fontSize: "14px",
                }}
              >
                Request the sponsor brief
              </a>
            </nav>
          </div>
        </header>

        <main>
          {/* Hero */}
          <section
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "44px 24px 0",
              display: "flex",
              flexWrap: "wrap",
              gap: "40px",
              alignItems: "center",
            }}
          >
            <div style={{ flex: "1 1 460px", minWidth: 0 }}>
              <div style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "1.4px", color: "#422D58" }}>
                SPONSOR INVITATION · 2027
              </div>
              <h1
                style={{
                  margin: "10px 0 16px",
                  fontFamily: "'Bodoni Moda', 'Bodoni MT', serif",
                  fontWeight: 700,
                  fontSize: "clamp(38px, 5vw, 64px)",
                  lineHeight: 1.05,
                  letterSpacing: "-0.5px",
                }}
              >
                A market, not a line.
              </h1>
              <p style={{ margin: "0 0 26px", fontSize: "18px", lineHeight: "29px", maxWidth: "540px" }}>
                Food, clothing and a path forward under one roof in North York. Neighbours shop with choice and dignity,
                free or pay-what-you-can.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <a
                  href="#contact"
                  className="btn"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    minHeight: "50px",
                    padding: "0 26px",
                    background: "#155196",
                    color: "#fff",
                    fontWeight: 700,
                    borderRadius: "2px",
                  }}
                >
                  Become a founding partner
                </a>
                <a
                  href="#model"
                  className="btn"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    minHeight: "50px",
                    padding: "0 22px",
                    border: "2px solid #155196",
                    color: "#155196",
                    fontWeight: 600,
                    borderRadius: "2px",
                  }}
                >
                  Step inside in 3-D
                </a>
              </div>
            </div>
            <Link
              href="/foodbank/market-hub-3d"
              className="zoom"
              style={{ flex: "1 1 520px", minWidth: 0, position: "relative", color: "#fff" }}
            >
              <img
                src="/foodbank/images/hub-exterior.jpg"
                alt="3-D concept model of the Rhema Community Market Hub, exterior view with main entrance and parking"
                style={{ display: "block", width: "100%", aspectRatio: "16 / 10", objectFit: "cover" }}
              />
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  bottom: 0,
                  background: "#0E3562",
                  padding: "10px 16px",
                  fontSize: "14px",
                  fontWeight: 700,
                }}
              >
                Explore the interactive 3-D model →
              </span>
            </Link>
          </section>

          {/* Key figures ribbon */}
          <section className="rv" style={{ maxWidth: "1280px", margin: "44px auto 0", padding: "0 24px" }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                borderTop: "4px solid #155196",
                borderBottom: "1px solid #E9EAEA",
              }}
            >
              <div style={{ padding: "20px 20px 20px 0" }}>
                <div
                  style={{
                    fontFamily: "'Bodoni Moda', serif",
                    fontWeight: 700,
                    fontSize: "40px",
                    lineHeight: "44px",
                    color: "#155196",
                  }}
                >
                  20,000
                </div>
                <div style={{ fontSize: "13px", lineHeight: "19px" }}>sq ft, charity-owned</div>
              </div>
              <div style={{ padding: "20px" }}>
                <div
                  style={{
                    fontFamily: "'Bodoni Moda', serif",
                    fontWeight: 700,
                    fontSize: "40px",
                    lineHeight: "44px",
                    color: "#155196",
                  }}
                >
                  1,200
                </div>
                <div style={{ fontSize: "13px", lineHeight: "19px" }}>households a week by Year 3</div>
              </div>
              <div style={{ padding: "20px" }}>
                <div
                  style={{
                    fontFamily: "'Bodoni Moda', serif",
                    fontWeight: 700,
                    fontSize: "40px",
                    lineHeight: "44px",
                    color: "#155196",
                  }}
                >
                  1.5M lbs
                </div>
                <div style={{ fontSize: "13px", lineHeight: "19px" }}>of food a year by Year 3</div>
              </div>
              <div style={{ padding: "20px" }}>
                <div
                  style={{
                    fontFamily: "'Bodoni Moda', serif",
                    fontWeight: 700,
                    fontSize: "40px",
                    lineHeight: "44px",
                    color: "#155196",
                  }}
                >
                  Fall 2027
                </div>
                <div style={{ fontSize: "13px", lineHeight: "19px" }}>first market opens, at the earliest</div>
              </div>
            </div>
          </section>

          {/* Why now */}
          <section
            id="need"
            className="rv"
            style={{
              maxWidth: "1280px",
              margin: "72px auto 0",
              padding: "0 24px",
              display: "flex",
              flexWrap: "wrap",
              gap: "32px 56px",
            }}
          >
            <div style={{ flex: "1 1 360px" }}>
              <div style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "1.4px", color: "#155196" }}>WHY NOW</div>
              <h2 style={{ margin: "8px 0 14px", fontFamily: "'Bodoni Moda', serif", fontSize: "34px", lineHeight: "40px" }}>
                We&apos;ve outgrown our walls.
              </h2>
              <p style={{ margin: "0 0 14px" }}>
                From 7 families a week in 2012 to 154 family visits a week today. Every Monday we turn a borrowed space
                into a food bank and pack it away two hours later.
              </p>
              <p style={{ margin: 0, color: "#5A5D63" }}>
                Space and storage, not willingness, now limit how many more families we can serve.
              </p>
            </div>
            <div style={{ flex: "1.4 1 480px", background: "#E8EEF4", padding: "28px 30px" }}>
              <div style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "1.2px", color: "#155196", marginBottom: "14px" }}>
                THE NEED IN TORONTO
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "20px" }}>
                <div>
                  <div
                    style={{
                      fontFamily: "'Bodoni Moda', serif",
                      fontWeight: 700,
                      fontSize: "34px",
                      lineHeight: "38px",
                      color: "#0E3562",
                    }}
                  >
                    4.06M
                  </div>
                  <div style={{ fontSize: "13px", lineHeight: "19px" }}>food bank visits this year, 333% more than in 2019</div>
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "'Bodoni Moda', serif",
                      fontWeight: 700,
                      fontSize: "34px",
                      lineHeight: "38px",
                      color: "#0E3562",
                    }}
                  >
                    84%
                  </div>
                  <div style={{ fontSize: "13px", lineHeight: "19px" }}>of visits are from returning clients</div>
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "'Bodoni Moda', serif",
                      fontWeight: 700,
                      fontSize: "34px",
                      lineHeight: "38px",
                      color: "#0E3562",
                    }}
                  >
                    2 in 3
                  </div>
                  <div style={{ fontSize: "13px", lineHeight: "19px" }}>parents skip meals so their children can eat</div>
                </div>
              </div>
              <div style={{ marginTop: "16px", fontSize: "12px", lineHeight: "18px", color: "#5A5D63" }}>
                Source: Daily Bread Food Bank and North York Harvest, Who&apos;s Hungry Report 2026.
              </div>
            </div>
          </section>

          {/* Step inside: 3-D centrepiece */}
          <section id="model" className="rv" style={{ marginTop: "72px", background: "#E8EEF4" }}>
            <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "52px 24px" }}>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "16px 40px",
                  alignItems: "flex-end",
                  justifyContent: "space-between",
                  marginBottom: "24px",
                }}
              >
                <div style={{ flex: "1 1 520px" }}>
                  <div style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "1.4px", color: "#155196" }}>
                    STEP INSIDE
                  </div>
                  <h2
                    style={{
                      margin: "8px 0 8px",
                      fontFamily: "'Bodoni Moda', serif",
                      fontSize: "clamp(30px, 3.4vw, 42px)",
                      lineHeight: 1.1,
                    }}
                  >
                    Walk through the building you&apos;ll help name.
                  </h2>
                  <p style={{ margin: 0, fontSize: "16px", lineHeight: "25px", maxWidth: "620px" }}>
                    Rotate it, zoom in, and click any zone to fly there: the Food Market, the Clothing Market, the
                    warehouse and the Pathways Hub.
                  </p>
                </div>
                <Link
                  href="/foodbank/market-hub-3d"
                  className="btn"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    minHeight: "50px",
                    padding: "0 24px",
                    background: "#155196",
                    color: "#fff",
                    fontWeight: 700,
                    borderRadius: "2px",
                  }}
                >
                  Open the 3-D model →
                </Link>
              </div>
              <Link
                href="/foodbank/market-hub-3d"
                className="zoom"
                style={{ position: "relative", color: "#fff", boxShadow: "0 24px 60px rgba(14,53,98,.18)" }}
              >
                <img
                  src="/foodbank/images/hub-cutaway-hd.jpg"
                  alt="Cutaway of the 3-D concept model showing all six zones of the Market Hub"
                  style={{ display: "block", width: "100%", aspectRatio: "16 / 9", objectFit: "cover" }}
                />
                <span
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "10px",
                    background: "rgba(14,53,98,.88)",
                    padding: "14px 22px",
                    fontSize: "16px",
                    fontWeight: 700,
                    borderRadius: "2px",
                    whiteSpace: "nowrap",
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  Explore in 3-D
                </span>
              </Link>
              <div
                style={{
                  marginTop: "32px",
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
                  gap: "24px",
                }}
              >
                <div style={{ borderTop: "4px solid #155196", paddingTop: "14px" }}>
                  <h3 style={{ margin: "0 0 6px", fontFamily: "'Bodoni Moda', serif", fontSize: "21px", lineHeight: "27px" }}>
                    Food Market
                  </h3>
                  <p style={{ margin: 0, fontSize: "14px", lineHeight: "22px" }}>
                    Shop the aisles with a cart and a monthly points allowance.
                  </p>
                </div>
                <div style={{ borderTop: "4px solid #155196", paddingTop: "14px" }}>
                  <h3 style={{ margin: "0 0 6px", fontFamily: "'Bodoni Moda', serif", fontSize: "21px", lineHeight: "27px" }}>
                    Clothing Market
                  </h3>
                  <p style={{ margin: 0, fontSize: "14px", lineHeight: "22px" }}>
                    Every season and age, arranged like a store, with fitting rooms.
                  </p>
                </div>
                <div style={{ borderTop: "4px solid #422D58", paddingTop: "14px" }}>
                  <h3 style={{ margin: "0 0 6px", fontFamily: "'Bodoni Moda', serif", fontSize: "21px", lineHeight: "27px" }}>
                    Pathways Hub
                  </h3>
                  <p style={{ margin: 0, fontSize: "14px", lineHeight: "22px" }}>
                    Benefits, tax filing, jobs, settlement and a small pharmacy.
                  </p>
                </div>
                <div style={{ borderTop: "4px solid #422D58", paddingTop: "14px" }}>
                  <h3 style={{ margin: "0 0 6px", fontFamily: "'Bodoni Moda', serif", fontSize: "21px", lineHeight: "27px" }}>
                    Pathways Mobile
                  </h3>
                  <p style={{ margin: 0, fontSize: "14px", lineHeight: "22px" }}>
                    A van that brings it all to neighbours who can&apos;t come to us.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Build the Hub: square-foot wall + tracker */}
          <section id="build" className="rv" style={{ marginTop: "72px", background: "#0E3562", color: "#fff" }}>
            <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "56px 24px" }}>
              <div style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "1.4px", color: "#C4D4E5" }}>
                BUILD THE HUB
              </div>
              <h2
                style={{
                  margin: "8px 0 10px",
                  fontFamily: "'Bodoni Moda', serif",
                  fontSize: "clamp(30px, 3.4vw, 42px)",
                  lineHeight: 1.1,
                  color: "#fff",
                }}
              >
                Every square foot has a name waiting for it.
              </h2>
              <p style={{ margin: "0 0 30px", fontSize: "16px", lineHeight: "25px", color: "#E8EEF4", maxWidth: "640px" }}>
                Each square below is 100 sq ft of the Hub. Pick a gift to see how much of the building it builds.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "36px", alignItems: "flex-start" }}>
                <div style={{ flex: "999 1 560px", minWidth: 0 }}>
                  <div
                    id="hubGrid"
                    role="img"
                    aria-label="Floor plan grid of 200 squares, each 100 sq ft, coloured by zone"
                    style={{ display: "grid", gridTemplateColumns: "repeat(20, minmax(0, 1fr))", gap: "3px" }}
                  >
                    {cells.map((bg, i) => {
                      const mine = i >= funded && i < funded + giftCells;
                      const isFunded = i < funded;
                      return (
                        <div
                          key={i}
                          style={{
                            aspectRatio: "1 / 1",
                            transition: "background-color .3s ease",
                            background: mine ? "#FFFFFF" : isFunded ? "#C4D4E5" : bg,
                            boxShadow: mine ? "0 0 0 2px #FFFFFF" : "none",
                          }}
                        />
                      );
                    })}
                  </div>
                  <div
                    style={{
                      marginTop: "14px",
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "8px 18px",
                      fontSize: "12px",
                      lineHeight: "16px",
                      color: "#C4D4E5",
                    }}
                  >
                    {ZONES.map((z) => (
                      <span key={z.name} style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                        <span style={{ width: "12px", height: "12px", background: z.bg }} />
                        {z.name}
                      </span>
                    ))}
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                      <span style={{ width: "12px", height: "12px", background: "#FFFFFF" }} />
                      Your gift
                    </span>
                  </div>
                </div>

                <div style={{ flex: "1 1 320px", display: "flex", flexDirection: "column", gap: "18px" }}>
                  <div style={{ fontSize: "13px", fontWeight: 600, color: "#C4D4E5" }}>Choose a gift</div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "10px" }}>
                    {AMOUNTS.map((a) => {
                      const on = a === gift;
                      return (
                        <button
                          key={a}
                          type="button"
                          aria-pressed={on}
                          onClick={() => setGift(a)}
                          style={{
                            minHeight: "48px",
                            borderRadius: "2px",
                            fontFamily: "Montserrat, sans-serif",
                            fontWeight: 700,
                            fontSize: "15px",
                            cursor: "pointer",
                            background: on ? "#FFFFFF" : "transparent",
                            color: on ? "#0E3562" : "#FFFFFF",
                            border: `1px solid ${on ? "#FFFFFF" : "#507CB0"}`,
                          }}
                        >
                          {shortAmt(a)}
                        </button>
                      );
                    })}
                    <button
                      type="button"
                      id="hubFounding"
                      aria-pressed={isFounding}
                      onClick={() => setGift(FOUNDING)}
                      style={{
                        gridColumn: "1 / -1",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                        minHeight: "68px",
                        padding: "12px 18px",
                        borderRadius: "2px",
                        border: `2px solid ${isFounding ? "#FFFFFF" : "#8676A0"}`,
                        background: isFounding ? "#422D58" : "rgba(66,45,88,.55)",
                        color: "#FFFFFF",
                        fontFamily: "Montserrat, sans-serif",
                        textAlign: "left",
                        cursor: "pointer",
                        boxShadow: isFounding ? "0 0 0 4px rgba(194,169,220,.35)" : "none",
                      }}
                    >
                      <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                        <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "1.2px", color: "#D0CAD5" }}>
                          FOUNDING PARTNER
                        </span>
                        <span style={{ fontSize: "14px", fontWeight: 500 }}>Name the building</span>
                      </span>
                      <span
                        style={{
                          fontFamily: "'Bodoni Moda', serif",
                          fontWeight: 700,
                          fontSize: "26px",
                          lineHeight: "30px",
                          whiteSpace: "nowrap",
                        }}
                      >
                        $2.5M
                      </span>
                    </button>
                  </div>
                  <div style={{ background: "rgba(255,255,255,.08)", padding: "20px 22px" }}>
                    <div style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 700, fontSize: "44px", lineHeight: "48px" }}>
                      {sq.toLocaleString("en-CA")} sq ft
                    </div>
                    <div style={{ marginTop: "6px", fontSize: "14px", lineHeight: "22px", color: "#E8EEF4" }}>
                      {isFounding
                        ? `A Founding Partner gift of $2,500,000 builds ${sq.toLocaleString("en-CA")} sq ft, ${share}, and puts your name on the building.`
                        : `A ${fmt(gift)} gift builds ${sq.toLocaleString("en-CA")} sq ft, ${share}.`}
                    </div>
                    <div style={{ marginTop: "8px", fontSize: "12px", lineHeight: "18px", color: "#C4D4E5" }}>
                      Based on {fmt(RATE_PER_SQFT)} per sq ft.
                    </div>
                  </div>
                  <a
                    href="#contact"
                    className="btn"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      minHeight: "50px",
                      padding: "0 24px",
                      background: "#fff",
                      color: "#0E3562",
                      fontWeight: 700,
                      borderRadius: "2px",
                    }}
                  >
                    Claim your square feet
                  </a>
                </div>
              </div>

              {/* Progress tracker */}
              <div style={{ marginTop: "52px", borderTop: "1px solid #507CB0", paddingTop: "32px" }}>
                {RAISED_TO_DATE > 0 && (
                  <>
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        justifyContent: "space-between",
                        alignItems: "baseline",
                        gap: "8px 24px",
                        marginBottom: "14px",
                      }}
                    >
                      <h3 style={{ margin: 0, fontFamily: "'Bodoni Moda', serif", fontSize: "26px", lineHeight: "32px", color: "#fff" }}>
                        Toward the early start
                      </h3>
                      <div style={{ fontSize: "15px" }}>
                        <strong style={{ fontSize: "22px" }}>{fmt(RAISED_TO_DATE)}</strong>{" "}
                        <span style={{ color: "#C4D4E5" }}>of $1.0M raised</span>
                      </div>
                    </div>
                    <div style={{ height: "14px", background: "rgba(255,255,255,.12)", position: "relative" }}>
                      <div
                        style={{
                          position: "absolute",
                          left: 0,
                          top: 0,
                          bottom: 0,
                          width: `${progressPct}%`,
                          background: "#8AA8CA",
                          transition: "width .6s ease",
                        }}
                      />
                    </div>
                  </>
                )}
                <ol
                  style={{
                    listStyle: "none",
                    margin: "22px 0 0",
                    padding: 0,
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                    gap: "20px",
                  }}
                >
                  <li>
                    <div style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "1px", color: "#8AA8CA" }}>NOW</div>
                    <strong style={{ display: "block", marginTop: "2px" }}>Raise the funds</strong>
                    <span style={{ fontSize: "13px", lineHeight: "20px", color: "#C4D4E5" }}>
                      Leadership pledges, a site and capital partners.
                    </span>
                  </li>
                  <li>
                    <div style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "1px", color: "#8AA8CA" }}>
                      FALL 2027 · $1.0M
                    </div>
                    <strong style={{ display: "block", marginTop: "2px" }}>Early start</strong>
                    <span style={{ fontSize: "13px", lineHeight: "20px", color: "#C4D4E5" }}>
                      The first phase of the market opens to families.
                    </span>
                  </li>
                  <li>
                    <div style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "1px", color: "#8AA8CA" }}>
                      3 YEARS · $12.5M
                    </div>
                    <strong style={{ display: "block", marginTop: "2px" }}>The full Hub</strong>
                    <span style={{ fontSize: "13px", lineHeight: "20px", color: "#C4D4E5" }}>
                      A permanent, owned 20,000 sq ft home.
                    </span>
                  </li>
                </ol>
                <p
                  style={{
                    margin: "26px 0 0",
                    padding: "14px 18px",
                    background: "rgba(255,255,255,.08)",
                    fontSize: "14px",
                    lineHeight: "22px",
                  }}
                >
                  <strong>Your gift is protected.</strong> Gifts are held in a separate designated account under Board of
                  Directors oversight until the Board approves the next phase.
                </p>
              </div>
            </div>
          </section>

          {/* Ways to partner */}
          <section id="partner" className="rv" style={{ maxWidth: "1280px", margin: "72px auto 0", padding: "0 24px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "20px" }}>
              <h2
                style={{
                  margin: 0,
                  fontFamily: "'Bodoni Moda', serif",
                  fontSize: "28px",
                  lineHeight: "34px",
                  color: "#155196",
                  whiteSpace: "nowrap",
                }}
              >
                WAYS TO PARTNER
              </h2>
              <div style={{ flex: 1, height: "1px", background: "#A8AAAD" }} />
            </div>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", minWidth: "620px", borderCollapse: "collapse", fontSize: "15px", lineHeight: "22px" }}>
                <thead>
                  <tr style={{ textAlign: "left", fontSize: "12px", letterSpacing: "1px", color: "#5A5D63" }}>
                    <th style={{ padding: "10px 12px 10px 0", fontWeight: 700 }}>TIER</th>
                    <th style={{ padding: "10px 12px", fontWeight: 700 }}>GIFT</th>
                    <th style={{ padding: "10px 12px", fontWeight: 700 }}>RECOGNITION</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="tr" style={{ borderTop: "1px solid #C4D4E5" }}>
                    <td style={{ padding: "14px 12px 14px 0", fontWeight: 700 }}>Founding Partner</td>
                    <td style={{ padding: "14px 12px", fontFamily: "'Bodoni Moda', serif", fontWeight: 700, fontSize: "20px", color: "#155196" }}>
                      $2,500,000
                    </td>
                    <td style={{ padding: "14px 12px" }}>Building naming, 10 years</td>
                  </tr>
                  <tr className="tr" style={{ borderTop: "1px solid #C4D4E5" }}>
                    <td style={{ padding: "14px 12px 14px 0", fontWeight: 700 }}>Market Partner</td>
                    <td style={{ padding: "14px 12px", fontFamily: "'Bodoni Moda', serif", fontWeight: 700, fontSize: "20px", color: "#155196" }}>
                      $1,000,000
                    </td>
                    <td style={{ padding: "14px 12px" }}>Food or Clothing Market naming</td>
                  </tr>
                  <tr className="tr" style={{ borderTop: "1px solid #C4D4E5" }}>
                    <td style={{ padding: "14px 12px 14px 0", fontWeight: 700 }}>Pathways Partner</td>
                    <td style={{ padding: "14px 12px", fontFamily: "'Bodoni Moda', serif", fontWeight: 700, fontSize: "20px", color: "#155196" }}>
                      $500,000
                    </td>
                    <td style={{ padding: "14px 12px" }}>Pathways Hub, Kitchen or Pathways Mobile</td>
                  </tr>
                  <tr className="tr" style={{ borderTop: "1px solid #C4D4E5" }}>
                    <td style={{ padding: "14px 12px 14px 0", fontWeight: 700 }}>Aisle Sponsor</td>
                    <td style={{ padding: "14px 12px", fontFamily: "'Bodoni Moda', serif", fontWeight: 700, fontSize: "20px", color: "#155196" }}>
                      $100,000
                    </td>
                    <td style={{ padding: "14px 12px" }}>A named aisle in the market</td>
                  </tr>
                  <tr className="tr" style={{ borderTop: "1px solid #C4D4E5" }}>
                    <td style={{ padding: "14px 12px 14px 0", fontWeight: 700 }}>Shelf Builder</td>
                    <td style={{ padding: "14px 12px", fontFamily: "'Bodoni Moda', serif", fontWeight: 700, fontSize: "20px", color: "#155196" }}>
                      $25,000
                    </td>
                    <td style={{ padding: "14px 12px" }}>Donor wall and guided tour</td>
                  </tr>
                  <tr className="tr" style={{ borderTop: "1px solid #C4D4E5", borderBottom: "1px solid #C4D4E5" }}>
                    <td style={{ padding: "14px 12px 14px 0", fontWeight: 700 }}>Neighbour</td>
                    <td style={{ padding: "14px 12px", fontFamily: "'Bodoni Moda', serif", fontWeight: 700, fontSize: "20px", color: "#155196" }}>
                      $1,000+
                    </td>
                    <td style={{ padding: "14px 12px" }}>Founding Neighbour recognition (or monthly)</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p style={{ margin: "14px 0 0", fontSize: "14px", color: "#5A5D63" }}>
              In-kind partners in food supply, trucking, refrigeration, shelving, design and legal services are also
              welcome.
            </p>
          </section>

          {/* Request the brief */}
          <section id="contact" className="rv" style={{ maxWidth: "1280px", margin: "72px auto 0", padding: "0 24px" }}>
            <div
              style={{
                background: "#422D58",
                color: "#fff",
                padding: "40px",
                display: "flex",
                flexWrap: "wrap",
                gap: "28px 56px",
              }}
            >
              <div style={{ flex: "1 1 340px" }}>
                <div style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "1.4px", color: "#D0CAD5" }}>
                  FOUNDING PARTNERS
                </div>
                <h2 style={{ margin: "8px 0 12px", fontFamily: "'Bodoni Moda', serif", fontSize: "34px", lineHeight: "40px", color: "#fff" }}>
                  Request the sponsor brief.
                </h2>
                <p style={{ margin: "0 0 18px", fontSize: "15px", lineHeight: "24px", color: "#fff" }}>
                  We&apos;ll send the brief and set up a conversation about where your gift fits.
                </p>
                <p style={{ margin: 0, fontSize: "14px", lineHeight: "22px", color: "#fff" }}>
                  <strong>Karen Grant Cater, Director Funds Development</strong>
                  <br />
                  (416) 496-1794 · karen.grantcater@rhemaonline.ca
                </p>
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const formData = new FormData(e.currentTarget);
                  const name = String(formData.get("name") || "").trim();
                  const org = String(formData.get("org") || "").trim();
                  const email = String(formData.get("email") || "").trim();
                  const tier = String(formData.get("tier") || "").trim();
                  const subject = encodeURIComponent(`Market Hub Sponsor Brief Request - ${org || name || "Inquiry"}`);
                  const body = encodeURIComponent(
                    `Name: ${name}\nOrganization: ${org}\nEmail: ${email}\nInterested in: ${tier}`
                  );
                  window.location.href = `mailto:karen.grantcater@rhemaonline.ca?subject=${subject}&body=${body}`;
                  setSubmitted(true);
                }}
                style={{ flex: "1.3 1 420px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "14px" }}
              >
                <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "13px", fontWeight: 600 }}>
                  Your name
                  <input
                    type="text"
                    name="name"
                    style={{
                      minHeight: "46px",
                      padding: "0 12px",
                      border: 0,
                      borderRadius: "2px",
                      font: "inherit",
                      fontWeight: 400,
                      color: "#1E2229",
                    }}
                  />
                </label>
                <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "13px", fontWeight: 600 }}>
                  Organization
                  <input
                    type="text"
                    name="org"
                    style={{
                      minHeight: "46px",
                      padding: "0 12px",
                      border: 0,
                      borderRadius: "2px",
                      font: "inherit",
                      fontWeight: 400,
                      color: "#1E2229",
                    }}
                  />
                </label>
                <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "13px", fontWeight: 600 }}>
                  Email
                  <input
                    type="email"
                    name="email"
                    style={{
                      minHeight: "46px",
                      padding: "0 12px",
                      border: 0,
                      borderRadius: "2px",
                      font: "inherit",
                      fontWeight: 400,
                      color: "#1E2229",
                    }}
                  />
                </label>
                <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "13px", fontWeight: 600 }}>
                  Interested in
                  <select
                    name="tier"
                    style={{
                      minHeight: "46px",
                      padding: "0 10px",
                      border: 0,
                      borderRadius: "2px",
                      font: "inherit",
                      fontWeight: 400,
                      color: "#1E2229",
                      background: "#fff",
                    }}
                  >
                    <option>Founding Partner</option>
                    <option>Market Partner</option>
                    <option>Pathways Partner</option>
                    <option>Aisle Sponsor</option>
                    <option>Shelf Builder</option>
                    <option>Neighbour</option>
                    <option>In-kind partnership</option>
                    <option>Not sure yet</option>
                  </select>
                </label>
                <button
                  type="submit"
                  className="btn"
                  style={{
                    gridColumn: "1 / -1",
                    minHeight: "50px",
                    border: 0,
                    borderRadius: "2px",
                    background: "#fff",
                    color: "#422D58",
                    font: "inherit",
                    fontWeight: 700,
                    fontSize: "15px",
                    cursor: "pointer",
                  }}
                >
                  {submitted ? "Thank you — we will be in touch" : "Send me the sponsor brief"}
                </button>
              </form>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer style={{ marginTop: "72px", background: "#155196", color: "#fff" }}>
          <div
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "32px 24px 20px",
              display: "flex",
              flexWrap: "wrap",
              gap: "20px 64px",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 700, fontSize: "22px" }}>RHEMA FOOD BANK</div>
              <div style={{ fontSize: "13px", lineHeight: "20px", marginTop: "8px", color: "#E8EEF4" }}>
                300 Steeprock Dr., North York, ON M3J 2X1 · 416-496-1794
              </div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 24px", fontSize: "13px", alignItems: "center" }}>
              <Link href="/foodbank" style={{ color: "#fff" }}>
                Food Bank
              </Link>
              <Link href="/foodbank#help" style={{ color: "#fff" }}>
                Get help
              </Link>
              <Link href="/foodbank#give" style={{ color: "#fff" }}>
                Donate
              </Link>
              <Link href={paths.privacyPolicy} style={{ color: "#fff" }}>
                Privacy policy
              </Link>
            </div>
          </div>
          <div
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "14px 24px 24px",
              borderTop: "1px solid #507CB0",
              fontSize: "12px",
              lineHeight: "18px",
            }}
          >
            © 2026 Rhema Christian Ministries Canada Inc., a registered charity (Charitable Registration No.
            87525-8121-RR0001) ·{" "}
            <em>Rhema Canada Inc. is not affiliated with Rhema Bible Church or Kenneth Hagin Ministries Canada.</em>
          </div>
        </footer>
      </div>
    </>
  );
}

MarketHubPage.getLayout = (page: React.ReactNode) => page;

export default MarketHubPage;
