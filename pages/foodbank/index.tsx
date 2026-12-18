import Head from "next/head";
import Link from "next/link";
import React, { useRef, useState } from "react";
import paths from "paths";

const TABS = [
  { id: 0, name: "Henry", role: "Client" },
  { id: 1, name: "Patricia", role: "Front desk" },
  { id: 2, name: "Lucy", role: "Volunteer" },
] as const;

function RhemaFoodBankPage() {
  const [activeTab, setActiveTab] = useState<number>(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const openVideo = () => {
    const d = dialogRef.current;
    const v = videoRef.current;
    if (d) {
      if (d.showModal) {
        d.showModal();
      } else {
        d.setAttribute("open", "");
      }
    }
    if (v) {
      v.play().catch(() => {});
    }
  };

  const closeVideo = () => {
    const d = dialogRef.current;
    const v = videoRef.current;
    if (v) {
      v.pause();
    }
    if (d) {
      if (d.close) {
        d.close();
      } else {
        d.removeAttribute("open");
      }
    }
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      const next = (index + (e.key === "ArrowRight" ? 1 : TABS.length - 1)) % TABS.length;
      setActiveTab(next);
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <>
      <Head>
        <title>Rhema Food Bank | Rhema Christian Ministries</title>
        <meta
          name="description"
          content="Every week, 154 families leave the Rhema Food Bank in North York with groceries, warmth and someone who knows their name. Get help, give or volunteer."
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
          scroll-padding-top: 150px;
        }
        body {
          margin: 0;
          background: #fff;
        }
        .rfb-root a {
          color: #155196;
          text-decoration: none;
        }
        .rfb-root a:hover {
          color: #0e3562;
          text-decoration: underline;
        }
        .rfb-root .hl:hover strong {
          text-decoration: underline;
        }
        .rfb-root .hdr {
          position: sticky;
          top: 0;
          z-index: 20;
          background: rgba(255, 255, 255, 0.82);
          backdrop-filter: saturate(180%) blur(14px);
          -webkit-backdrop-filter: saturate(180%) blur(14px);
        }
        .rfb-root .prog {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: #155196;
          transform-origin: 0 50%;
          transform: scaleX(0);
          z-index: 30;
        }
        .rfb-root .zoom {
          overflow: hidden;
          display: block;
        }
        .rfb-root .zoom img {
          transition: transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
        }
        .rfb-root .zoom:hover img,
        .rfb-root a:hover .zoom img {
          transform: scale(1.05);
        }
        .rfb-root .btn {
          transition: transform 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
        }
        .rfb-root .btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(14, 53, 98, 0.22);
          text-decoration: none;
        }
        .rfb-root .card {
          transition: transform 0.25s ease, box-shadow 0.25s ease;
          border-radius: 0;
        }
        .rfb-root .card:hover {
          transform: translateY(-4px);
          box-shadow: 0 14px 30px rgba(14, 53, 98, 0.14);
          text-decoration: none;
        }
        @keyframes rfb-grow {
          to {
            transform: scaleX(1);
          }
        }
        @keyframes rfb-rise {
          from {
            opacity: 0;
            transform: translateY(28px);
          }
          to {
            opacity: 1;
            transform: none;
          }
        }
        @keyframes rfb-kb {
          from {
            transform: scale(1.08);
          }
          to {
            transform: scale(1);
          }
        }
        @media (prefers-reduced-motion: no-preference) {
          @supports (animation-timeline: view()) {
            .rfb-root .prog {
              animation: rfb-grow linear both;
              animation-timeline: scroll(root);
            }
            .rfb-root .rv {
              animation: rfb-rise linear both;
              animation-timeline: view();
              animation-range: entry 0% entry 90%;
            }
          }
          .rfb-root .kb {
            animation: rfb-kb 9s ease-out both;
          }
        }
        .rfb-root :focus-visible {
          outline: 3px solid #507cb0;
          outline-offset: 2px;
        }
        .rfb-root summary::-webkit-details-marker {
          display: none;
        }
        #henryDialog::backdrop {
          background: rgba(14, 20, 30, 0.82);
        }
      `}</style>

      <div
        className="rfb-root"
        style={{
          fontFamily: "Montserrat, 'Century Gothic', sans-serif",
          color: "#1E2229",
          fontSize: "15px",
          lineHeight: "24px",
        }}
      >
        {/* Utility bar */}
        <div style={{ background: "#0E3562", color: "#fff" }}>
          <div
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "8px 24px",
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "8px",
              fontSize: "12px",
              lineHeight: "16px",
              fontWeight: 500,
            }}
          >
            <span>A ministry of Rhema Christian Ministries (RCM) · Serving North York since 2012</span>
            <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
              <a href="#help" style={{ color: "#fff" }}>
                Get food support
              </a>
              <a href="#volunteer" style={{ color: "#fff" }}>
                Volunteer
              </a>
              <Link href="/" style={{ color: "#C4D4E5" }}>
                rhemaonline.ca
              </Link>
            </div>
          </div>
        </div>

        {/* Masthead */}
        <div className="prog" aria-hidden="true" />
        <header className="hdr" style={{ borderBottom: "1px solid #E9EAEA" }}>
          <div
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "18px 24px 0",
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
                  style={{ display: "block", height: "64px", width: "auto" }}
                />
              </Link>
              <div>
                <div
                  style={{
                    fontFamily: "'Bodoni Moda', 'Bodoni MT', serif",
                    fontWeight: 700,
                    fontSize: "30px",
                    lineHeight: "32px",
                    color: "#155196",
                    letterSpacing: "0.5px",
                  }}
                >
                  RHEMA FOOD BANK
                </div>
                <div style={{ display: "flex", gap: "4px", flexDirection: "column", marginTop: "6px", width: "120px" }}>
                  <div style={{ height: "4px", background: "#155196" }} />
                  <div style={{ height: "4px", background: "#155196" }} />
                </div>
              </div>
            </div>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <a
                href="#help"
                className="btn"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: "44px",
                  padding: "0 18px",
                  border: "2px solid #155196",
                  color: "#155196",
                  fontWeight: 600,
                  fontSize: "14px",
                  borderRadius: "2px",
                }}
              >
                I need food
              </a>
              <a
                href="#give"
                className="btn"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: "44px",
                  padding: "0 22px",
                  background: "#155196",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: "14px",
                  borderRadius: "2px",
                }}
              >
                Donate
              </a>
            </div>
          </div>
          <nav
            aria-label="Food Bank sections"
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "14px 24px 0",
              display: "flex",
              flexWrap: "wrap",
              gap: "4px 28px",
              fontSize: "13px",
              fontWeight: 600,
              letterSpacing: "0.6px",
              textTransform: "uppercase",
            }}
          >
            <a href="#help" style={{ color: "#1E2229", paddingBottom: "12px", borderBottom: "3px solid #155196" }}>
              Get help
            </a>
            <a href="#work" style={{ color: "#1E2229", paddingBottom: "12px" }}>
              Our work
            </a>
            <a href="#stories" style={{ color: "#1E2229", paddingBottom: "12px" }}>
              Stories
            </a>
            <a href="#give" style={{ color: "#1E2229", paddingBottom: "12px" }}>
              Give
            </a>
            <a href="#volunteer" style={{ color: "#1E2229", paddingBottom: "12px" }}>
              Volunteer
            </a>
            <a href="#partners" style={{ color: "#1E2229", paddingBottom: "12px" }}>
              Partners
            </a>
            <Link href="/foodbank/market-hub" style={{ color: "#422D58", paddingBottom: "12px" }}>
              Market Hub
            </Link>
          </nav>
        </header>

        {/* Ticker */}
        <div style={{ background: "#E8EEF4" }}>
          <div
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "10px 24px",
              display: "flex",
              flexWrap: "wrap",
              gap: "6px 24px",
              alignItems: "center",
              fontSize: "13px",
              lineHeight: "18px",
            }}
          >
            <span
              style={{
                background: "#155196",
                color: "#fff",
                fontWeight: 700,
                fontSize: "11px",
                letterSpacing: "1px",
                padding: "3px 8px",
              }}
            >
              THIS SEASON
            </span>
            <span>
              <strong>~300</strong> Christmas grocery bags going out to local households
            </span>
            <span style={{ color: "#A8AAAD" }} aria-hidden="true">
              |
            </span>
            <a href="#volunteer" style={{ fontWeight: 600 }}>
              Volunteers needed for the Community Christmas Luncheon →
            </a>
          </div>
        </div>

        <main style={{ maxWidth: "1280px", margin: "0 auto", padding: "28px 24px 0" }}>
          {/* Lead zone: 3 columns like a news front */}
          <section style={{ display: "flex", flexWrap: "wrap", gap: "28px", alignItems: "flex-start" }}>
            {/* Left rail: at a glance */}
            <aside style={{ flex: "1 1 220px", maxWidth: "260px", minWidth: "200px", order: 1 }}>
              <h2
                style={{
                  margin: "0 0 4px",
                  fontSize: "12px",
                  lineHeight: "16px",
                  letterSpacing: "1.2px",
                  fontWeight: 700,
                  color: "#155196",
                }}
              >
                AT A GLANCE
              </h2>
              <div style={{ height: "1px", background: "#A8AAAD", marginBottom: "8px" }} />
              <div style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ padding: "12px 0", borderBottom: "1px solid #E9EAEA" }}>
                  <div
                    style={{
                      fontFamily: "'Bodoni Moda', serif",
                      fontWeight: 700,
                      fontSize: "40px",
                      lineHeight: "44px",
                      color: "#155196",
                    }}
                  >
                    154
                  </div>
                  <div style={{ fontSize: "13px", lineHeight: "19px" }}>
                    family visits every week, up from about 7 in 2012
                  </div>
                </div>
                <div style={{ padding: "12px 0", borderBottom: "1px solid #E9EAEA" }}>
                  <div
                    style={{
                      fontFamily: "'Bodoni Moda', serif",
                      fontWeight: 700,
                      fontSize: "40px",
                      lineHeight: "44px",
                      color: "#155196",
                    }}
                  >
                    2,000+
                  </div>
                  <div style={{ fontSize: "13px", lineHeight: "19px" }}>family visits every quarter</div>
                </div>
                <div style={{ padding: "12px 0", borderBottom: "1px solid #E9EAEA" }}>
                  <div
                    style={{
                      fontFamily: "'Bodoni Moda', serif",
                      fontWeight: 700,
                      fontSize: "40px",
                      lineHeight: "44px",
                      color: "#155196",
                    }}
                  >
                    14
                  </div>
                  <div style={{ fontSize: "13px", lineHeight: "19px" }}>years of weekly service</div>
                </div>
                <div style={{ padding: "12px 0" }}>
                  <div
                    style={{
                      fontFamily: "'Bodoni Moda', serif",
                      fontWeight: 700,
                      fontSize: "40px",
                      lineHeight: "44px",
                      color: "#155196",
                    }}
                  >
                    765
                  </div>
                  <div style={{ fontSize: "13px", lineHeight: "19px" }}>volunteer hours a year</div>
                </div>
              </div>
              <a href="#" style={{ display: "inline-block", marginTop: "6px", fontSize: "13px", fontWeight: 600 }}>
                Full impact report →
              </a>
            </aside>

            {/* Centre: lead story */}
            <article style={{ flex: "999 1 520px", minWidth: 0, order: 2 }}>
              <div className="zoom" style={{ position: "relative" }}>
                <img
                  className="kb"
                  src="/foodbank/images/hero.jpg"
                  alt="Rhema Food Bank volunteers in branded sweatshirts with holiday mascots outside the food bank"
                  style={{ display: "block", width: "100%", aspectRatio: "16 / 9", objectFit: "cover" }}
                />
                <span
                  style={{
                    position: "absolute",
                    left: 0,
                    bottom: 0,
                    background: "#155196",
                    color: "#fff",
                    fontSize: "11px",
                    fontWeight: 700,
                    letterSpacing: "1px",
                    padding: "5px 10px",
                  }}
                >
                  OPEN TO THE WHOLE COMMUNITY
                </span>
              </div>
              <h1
                style={{
                  margin: "18px 0 10px",
                  fontFamily: "'Bodoni Moda', 'Bodoni MT', serif",
                  fontWeight: 700,
                  fontSize: "clamp(32px, 4.2vw, 52px)",
                  lineHeight: 1.1,
                  letterSpacing: "-0.5px",
                  color: "#1E2229",
                }}
              >
                No family in our community should go hungry.
              </h1>
              <p style={{ margin: "0 0 18px", fontSize: "17px", lineHeight: "27px", color: "#1E2229" }}>
                Every week, 154 families leave the Rhema Food Bank with groceries, warmth and someone who knows their
                name. Your support keeps the shelves full.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <a
                  href="#give"
                  className="btn"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    minHeight: "48px",
                    padding: "0 26px",
                    background: "#155196",
                    color: "#fff",
                    fontWeight: 700,
                    borderRadius: "2px",
                  }}
                >
                  Donate today
                </a>
                <a
                  href="#help"
                  className="btn"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    minHeight: "48px",
                    padding: "0 22px",
                    border: "2px solid #155196",
                    color: "#155196",
                    fontWeight: 600,
                    borderRadius: "2px",
                  }}
                >
                  I need food support
                </a>
              </div>
            </article>

            {/* Right rail: our work */}
            <aside id="work" style={{ flex: "1 1 280px", maxWidth: "340px", minWidth: "260px", order: 3 }}>
              <h2
                style={{
                  margin: "0 0 4px",
                  fontSize: "12px",
                  lineHeight: "16px",
                  letterSpacing: "1.2px",
                  fontWeight: 700,
                  color: "#155196",
                }}
              >
                WHAT WE DO
              </h2>
              <div style={{ height: "1px", background: "#A8AAAD", marginBottom: "14px" }} />
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <a href="#" className="hl" style={{ display: "flex", gap: "12px", color: "#1E2229" }}>
                  <span className="zoom" style={{ width: "112px", height: "74px", flex: "none" }}>
                    <img
                      src="/foodbank/images/corn.jpg"
                      alt="Food bank team sorting fresh corn beside a Second Harvest truck"
                      style={{ width: "112px", height: "74px", objectFit: "cover", display: "block" }}
                    />
                  </span>
                  <span>
                    <strong style={{ display: "block", fontSize: "15px", lineHeight: "20px" }}>Weekly food bank</strong>
                    <span style={{ fontSize: "13px", lineHeight: "19px", color: "#5A5D63" }}>
                      Fresh groceries every week, much of it rescued by Second Harvest.
                    </span>
                  </span>
                </a>
                <a href="#" className="hl" style={{ display: "flex", gap: "12px", color: "#1E2229" }}>
                  <span className="zoom" style={{ width: "112px", height: "74px", flex: "none" }}>
                    <img
                      src="/foodbank/images/holiday.jpg"
                      alt="Volunteers packing Christmas grocery bags"
                      style={{ width: "112px", height: "74px", objectFit: "cover", display: "block" }}
                    />
                  </span>
                  <span>
                    <strong style={{ display: "block", fontSize: "15px", lineHeight: "20px" }}>
                      Holiday grocery bags
                    </strong>
                    <span style={{ fontSize: "13px", lineHeight: "19px", color: "#5A5D63" }}>
                      About 300 Christmas dinners packed this year.
                    </span>
                  </span>
                </a>
                <a href="#" className="hl" style={{ display: "flex", gap: "12px", color: "#1E2229" }}>
                  <span className="zoom" style={{ width: "112px", height: "74px", flex: "none" }}>
                    <img
                      src="/foodbank/images/clothing.jpg"
                      alt="Clothing racks and display tables at a Rhema pop-up boutique"
                      style={{ width: "112px", height: "74px", objectFit: "cover", display: "block" }}
                    />
                  </span>
                  <span>
                    <strong style={{ display: "block", fontSize: "15px", lineHeight: "20px" }}>Clothing support</strong>
                    <span style={{ fontSize: "13px", lineHeight: "19px", color: "#5A5D63" }}>
                      Coats and clothes from neighbours, so families choose what fits.
                    </span>
                  </span>
                </a>
                <a href="#" className="hl" style={{ display: "flex", gap: "12px", color: "#1E2229" }}>
                  <span className="zoom" style={{ width: "112px", height: "74px", flex: "none" }}>
                    <img
                      src="/foodbank/images/pantry2014.jpg"
                      alt="A volunteer stocking the first pantry shelves in 2014"
                      style={{ width: "112px", height: "74px", objectFit: "cover", display: "block" }}
                    />
                  </span>
                  <span>
                    <strong style={{ display: "block", fontSize: "15px", lineHeight: "20px" }}>
                      Our story: from 7 families to 154
                    </strong>
                    <span style={{ fontSize: "13px", lineHeight: "19px", color: "#5A5D63" }}>
                      How a church pantry opened its doors to North York.
                    </span>
                  </span>
                </a>
              </div>
            </aside>
          </section>

          {/* Get help strip */}
          <section
            className="rv"
            id="help"
            style={{
              marginTop: "40px",
              background: "#E8EEF4",
              padding: "24px 28px",
              display: "flex",
              flexWrap: "wrap",
              gap: "16px 40px",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ flex: "1 1 420px" }}>
              <h2
                style={{
                  margin: "0 0 4px",
                  fontFamily: "'Bodoni Moda', serif",
                  fontSize: "26px",
                  lineHeight: "32px",
                  color: "#155196",
                }}
              >
                Need groceries this week?
              </h2>
              <p style={{ margin: 0, fontSize: "15px", lineHeight: "23px" }}>
                Open to anyone in the community. 300 Steeprock Dr., North York · [PICK-UP DAY &amp; HOURS]
              </p>
            </div>
            <a
              href="#"
              className="btn"
              style={{
                display: "inline-flex",
                alignItems: "center",
                minHeight: "48px",
                padding: "0 24px",
                background: "#155196",
                color: "#fff",
                fontWeight: 700,
                borderRadius: "2px",
              }}
            >
              Request food support
            </a>
          </section>

          {/* Give */}
          <section className="rv" id="give" style={{ marginTop: "56px" }}>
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
                YOUR GIFT AT WORK
              </h2>
              <div style={{ flex: 1, height: "1px", background: "#A8AAAD" }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px" }}>
              <Link
                href={paths.giving}
                className="card"
                style={{ display: "block", border: "1px solid #C4D4E5", padding: "22px", color: "#1E2229" }}
              >
                <div
                  style={{
                    fontFamily: "'Bodoni Moda', serif",
                    fontWeight: 700,
                    fontSize: "44px",
                    lineHeight: "48px",
                    color: "#155196",
                  }}
                >
                  $50
                </div>
                <div style={{ marginTop: "6px" }}>Half a week of groceries for one family.</div>
              </Link>
              <Link
                href={paths.giving}
                className="card"
                style={{ display: "block", background: "#155196", padding: "22px", color: "#fff" }}
              >
                <div
                  style={{
                    fontFamily: "'Bodoni Moda', serif",
                    fontWeight: 700,
                    fontSize: "44px",
                    lineHeight: "48px",
                  }}
                >
                  $100
                </div>
                <div style={{ marginTop: "6px" }}>A full week of groceries for one family.</div>
              </Link>
              <Link
                href={paths.giving}
                className="card"
                style={{ display: "block", border: "1px solid #C4D4E5", padding: "22px", color: "#1E2229" }}
              >
                <div
                  style={{
                    fontFamily: "'Bodoni Moda', serif",
                    fontWeight: 700,
                    fontSize: "44px",
                    lineHeight: "48px",
                    color: "#155196",
                  }}
                >
                  $500
                </div>
                <div style={{ marginTop: "6px" }}>A week of groceries for five families.</div>
              </Link>
              <Link
                href={paths.giving}
                className="card"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "6px",
                  background: "#0E3562",
                  padding: "22px",
                  color: "#fff",
                  textAlign: "center",
                }}
              >
                <span style={{ fontWeight: 700, fontSize: "18px" }}>Give any amount →</span>
                <span style={{ fontSize: "13px", color: "#C4D4E5" }}>One-time or monthly</span>
              </Link>
            </div>
          </section>

          {/* Story + Get involved */}
          <section className="rv" style={{ marginTop: "56px", display: "flex", flexWrap: "wrap", gap: "28px" }}>
            <div
              id="stories"
              style={{
                flex: "999 1 520px",
                minWidth: 0,
                background: "#422D58",
                color: "#fff",
                padding: "28px 32px 32px",
                display: "flex",
                flexDirection: "column",
                gap: "22px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "8px 24px",
                  borderBottom: "1px solid #6F5A88",
                }}
              >
                <div
                  style={{
                    fontSize: "12px",
                    fontWeight: 700,
                    letterSpacing: "1.2px",
                    color: "#D0CAD5",
                    paddingBottom: "10px",
                  }}
                >
                  IN THEIR WORDS
                </div>
                <div role="tablist" aria-label="Testimonials" style={{ display: "flex", flexWrap: "wrap", gap: "4px 22px" }}>
                  {TABS.map((t) => {
                    const isSelected = activeTab === t.id;
                    return (
                      <button
                        key={t.id}
                        ref={(el) => {
                          tabRefs.current[t.id] = el;
                        }}
                        type="button"
                        role="tab"
                        id={`vtab-${t.id}`}
                        aria-controls={`voice-${t.id}`}
                        aria-selected={isSelected}
                        onClick={() => setActiveTab(t.id)}
                        onKeyDown={(e) => handleTabKeyDown(e, t.id)}
                        style={{
                          minHeight: "44px",
                          padding: "0 4px",
                          background: "none",
                          border: 0,
                          borderBottom: `3px solid ${isSelected ? "#FFFFFF" : "transparent"}`,
                          color: isSelected ? "#FFFFFF" : "#D0CAD5",
                          font: "inherit",
                          fontSize: "14px",
                          cursor: "pointer",
                        }}
                      >
                        <strong>{t.name}</strong> · {t.role}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Henry */}
              <div
                id="voice-0"
                role="tabpanel"
                aria-labelledby="vtab-0"
                hidden={activeTab !== 0}
                style={{ display: activeTab === 0 ? "flex" : "none", flexWrap: "wrap", gap: "28px", alignItems: "center" }}
              >
                <button
                  type="button"
                  className="zoom"
                  onClick={openVideo}
                  aria-label="Play Henry's story, 1 minute 14 seconds"
                  style={{
                    position: "relative",
                    flex: "0 0 180px",
                    aspectRatio: "392 / 848",
                    maxHeight: "390px",
                    padding: 0,
                    border: 0,
                    overflow: "hidden",
                    cursor: "pointer",
                    background: "#2B1D39",
                    color: "#fff",
                    font: "inherit",
                    textAlign: "left",
                  }}
                >
                  <img
                    src="/foodbank/images/henry-poster.jpg"
                    alt=""
                    style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
                  />
                  <span
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "linear-gradient(180deg, rgba(43,29,57,0) 55%, rgba(43,29,57,.85) 100%)",
                    }}
                  />
                  <span
                    style={{
                      position: "absolute",
                      left: "50%",
                      top: "68%",
                      transform: "translate(-50%, -50%)",
                      width: "64px",
                      height: "64px",
                      borderRadius: "50%",
                      background: "rgba(255,255,255,.92)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "0 6px 20px rgba(0,0,0,.3)",
                    }}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M8 5v14l11-7z" fill="#422D58" />
                    </svg>
                  </span>
                  <span
                    style={{
                      position: "absolute",
                      left: "12px",
                      bottom: "10px",
                      fontSize: "12px",
                      fontWeight: 700,
                      letterSpacing: ".5px",
                    }}
                  >
                    1:14
                  </span>
                </button>
                <div style={{ flex: "1 1 280px", display: "flex", flexDirection: "column", gap: "18px" }}>
                  <blockquote style={{ margin: 0, fontFamily: "'Bodoni Moda', serif", fontSize: "26px", lineHeight: "36px" }}>
                    <span style={{ color: "#A8AAAD" }}>{"{ "}</span>Rhema Food Bank is not just providing groceries; they
                    are providing a lifeline to families.<span style={{ color: "#A8AAAD" }}>{" }"}</span>
                  </blockquote>
                  <div>
                    <strong>Henry, father of three</strong>
                    <div style={{ fontSize: "13px", color: "#D0CAD5" }}>Visiting the food bank for over two years</div>
                  </div>
                  <button
                    type="button"
                    className="btn"
                    onClick={openVideo}
                    style={{
                      alignSelf: "flex-start",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      minHeight: "44px",
                      padding: "0 18px",
                      background: "transparent",
                      border: "1px solid #fff",
                      borderRadius: "2px",
                      color: "#fff",
                      font: "inherit",
                      fontWeight: 600,
                      fontSize: "14px",
                      cursor: "pointer",
                    }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M8 5v14l11-7z" fill="#fff" />
                    </svg>
                    Watch Henry&apos;s story
                  </button>
                </div>
              </div>

              {/* Patricia */}
              <div
                id="voice-1"
                role="tabpanel"
                aria-labelledby="vtab-1"
                hidden={activeTab !== 1}
                style={{ display: activeTab === 1 ? "flex" : "none", flexWrap: "wrap", gap: "28px", alignItems: "center" }}
              >
                <div
                  style={{
                    position: "relative",
                    flex: "0 0 180px",
                    aspectRatio: "392 / 848",
                    maxHeight: "390px",
                    background: "#2B1D39",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 700, fontSize: "96px", color: "#8676A0" }}
                  >
                    P
                  </span>
                  <span
                    style={{
                      position: "absolute",
                      left: "12px",
                      bottom: "10px",
                      fontSize: "11px",
                      fontWeight: 700,
                      letterSpacing: "1px",
                      color: "#D0CAD5",
                    }}
                  >
                    PHOTO TO COME
                  </span>
                </div>
                <div style={{ flex: "1 1 280px", display: "flex", flexDirection: "column", gap: "18px" }}>
                  <blockquote style={{ margin: 0, fontFamily: "'Bodoni Moda', serif", fontSize: "26px", lineHeight: "36px" }}>
                    <span style={{ color: "#A8AAAD" }}>{"{ "}</span>At Rhema Foodbank, we offer more than food. We offer
                    compassion, dignity, community…<span style={{ color: "#A8AAAD" }}>{" }"}</span>
                  </blockquote>
                  <div>
                    <strong>Patricia</strong>
                    <div style={{ fontSize: "13px", color: "#D0CAD5" }}>
                      Administrative Secretary, at the front desk since 2025
                    </div>
                  </div>
                  <details style={{ fontSize: "14px", lineHeight: "22px" }}>
                    <summary
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        minHeight: "44px",
                        padding: "0 18px",
                        border: "1px solid #fff",
                        borderRadius: "2px",
                        fontWeight: 600,
                        cursor: "pointer",
                        listStyle: "none",
                      }}
                    >
                      Read Patricia’s full story
                    </summary>
                    <div style={{ marginTop: "14px", padding: "16px 18px", background: "rgba(255,255,255,.07)", color: "#F0ECF4" }}>
                      <p style={{ margin: "0 0 10px" }}>
                        During the pandemic, before joining Rhema Foodbank in 2025, I remember seeing Rhema food baskets
                        in the hallways of my building. At a time when so many families faced uncertainty, those baskets
                        reminded me that help and hope were reaching people right where they lived.
                      </p>
                      <p style={{ margin: "0 0 10px" }}>
                        Today, serving at the front desk, I witness that impact firsthand. Every person who walks through
                        our doors has a story.
                      </p>
                      <p style={{ margin: "0 0 10px" }}>
                        I’ve met newcomers finding their footing in Canada, mothers battling serious illnesses, and
                        families struggling to make ends meet. I’ve seen how a simple food hamper, a helping hand, or a
                        word of encouragement can make a meaningful difference.
                      </p>
                      <p style={{ margin: "0 0 10px" }}>
                        At Rhema Foodbank, we offer more than food. We offer compassion, dignity, community, and the
                        reassurance that no one has to face life’s challenges alone.
                      </p>
                      <p style={{ margin: "0 0 10px" }}>
                        Serving here has deepened my passion for helping others and allowed me to witness God’s grace in
                        action.
                      </p>
                      <p style={{ margin: "0 0 10px" }}>
                        To everyone who gives, volunteers, and supports this ministry, thank you. Together, we’re
                        bringing hope to more families, one life at a time.
                      </p>
                    </div>
                  </details>
                </div>
              </div>

              {/* Lucy */}
              <div
                id="voice-2"
                role="tabpanel"
                aria-labelledby="vtab-2"
                hidden={activeTab !== 2}
                style={{ display: activeTab === 2 ? "flex" : "none", flexWrap: "wrap", gap: "28px", alignItems: "center" }}
              >
                <div
                  style={{
                    position: "relative",
                    flex: "0 0 180px",
                    aspectRatio: "392 / 848",
                    maxHeight: "390px",
                    background: "#2B1D39",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 700, fontSize: "96px", color: "#8676A0" }}
                  >
                    L
                  </span>
                  <span
                    style={{
                      position: "absolute",
                      left: "12px",
                      bottom: "10px",
                      fontSize: "11px",
                      fontWeight: 700,
                      letterSpacing: "1px",
                      color: "#D0CAD5",
                    }}
                  >
                    PHOTO TO COME
                  </span>
                </div>
                <div style={{ flex: "1 1 280px", display: "flex", flexDirection: "column", gap: "18px" }}>
                  <blockquote style={{ margin: 0, fontFamily: "'Bodoni Moda', serif", fontSize: "26px", lineHeight: "36px" }}>
                    <span style={{ color: "#A8AAAD" }}>{"{ "}</span>Rhema Foodbank is more than a place to receive food.
                    It’s a community built on faith, compassion, and genuine relationships.
                    <span style={{ color: "#A8AAAD" }}>{" }"}</span>
                  </blockquote>
                  <div>
                    <strong>Lucy Anthony</strong>
                    <div style={{ fontSize: "13px", color: "#D0CAD5" }}>Volunteer since 2018</div>
                  </div>
                  <details style={{ fontSize: "14px", lineHeight: "22px" }}>
                    <summary
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        minHeight: "44px",
                        padding: "0 18px",
                        border: "1px solid #fff",
                        borderRadius: "2px",
                        fontWeight: 600,
                        cursor: "pointer",
                        listStyle: "none",
                      }}
                    >
                      Read Lucy’s full story
                    </summary>
                    <div style={{ marginTop: "14px", padding: "16px 18px", background: "rgba(255,255,255,.07)", color: "#F0ECF4" }}>
                      <p style={{ margin: "0 0 10px" }}>
                        Since joining Rhema Foodbank as a volunteer in 2018, I’ve been grateful to God for the privilege
                        of serving our community. What makes this ministry so special is the relationships we build with
                        the people who come through our doors.
                      </p>
                      <p style={{ margin: "0 0 10px" }}>
                        We share conversations, laughter, encouragement, and prayers. Seeing the joy on people’s faces
                        when they receive their food baskets is truly heartwarming.
                      </p>
                      <p style={{ margin: "0 0 10px" }}>
                        But our care goes beyond providing food. We pray with those facing difficult circumstances,
                        visit people in the hospital, and reach out to those we haven’t seen in a while. I’ve witnessed
                        incredible testimonies of God’s healing power, including a woman who shared that she was
                        cancer-free after we had prayed with her.
                      </p>
                      <p style={{ margin: "0 0 10px" }}>
                        We also welcome newcomers to Canada, offering practical support, encouragement, and a sense of
                        belonging as they begin a new chapter in their lives.
                      </p>
                      <p style={{ margin: "0 0 10px" }}>
                        Rhema Foodbank is more than a place to receive food. It’s a community built on faith,
                        compassion, and genuine relationships.
                      </p>
                      <p style={{ margin: "0 0 10px" }}>
                        Serving here has shown me how God’s love can transform lives through simple acts of kindness.
                        I’m truly thankful for the opportunity to be part of this ministry.
                      </p>
                      <p style={{ margin: "0 0 10px" }}>
                        May God continue to bless Rhema Foodbank as we bring hope, care, and encouragement to families
                        in our community.
                      </p>
                    </div>
                  </details>
                </div>
              </div>
            </div>

            <div id="volunteer" style={{ flex: "1 1 340px", display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ borderTop: "4px solid #155196", paddingTop: "14px" }}>
                <h3 style={{ margin: "0 0 6px", fontFamily: "'Bodoni Moda', serif", fontSize: "22px", lineHeight: "28px" }}>
                  Give a few hours
                </h3>
                <p style={{ margin: "0 0 8px", fontSize: "14px", lineHeight: "22px" }}>
                  Sort, pack, drive or welcome families. No experience needed.
                </p>
                <a href="#" style={{ fontWeight: 700, fontSize: "14px" }}>
                  Volunteer with us →
                </a>
              </div>
              <div id="partners" style={{ borderTop: "4px solid #155196", paddingTop: "14px" }}>
                <h3 style={{ margin: "0 0 6px", fontFamily: "'Bodoni Moda', serif", fontSize: "22px", lineHeight: "28px" }}>
                  Partner with us
                </h3>
                <p style={{ margin: "0 0 8px", fontSize: "14px", lineHeight: "22px" }}>
                  For corporations, foundations, government and churches.
                </p>
                <a href="#" style={{ fontWeight: 700, fontSize: "14px" }}>
                  Explore partnerships →
                </a>
              </div>
            </div>
          </section>

          {/* Partners strip */}
          <section
            className="rv"
            aria-label="Partners"
            style={{ marginTop: "40px", display: "flex", flexWrap: "wrap", alignItems: "stretch", border: "1px solid #C4D4E5" }}
          >
            <div
              style={{
                flex: "1 1 170px",
                background: "#155196",
                color: "#fff",
                padding: "16px 22px",
                display: "flex",
                alignItems: "center",
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "1.4px",
                whiteSpace: "nowrap",
              }}
            >
              WORKING ALONGSIDE
            </div>
            <div
              style={{
                flex: "999 1 480px",
                background: "#E8EEF4",
                padding: "14px 24px",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "10px 18px",
                fontSize: "15px",
              }}
            >
              <span style={{ fontWeight: 600, color: "#0E3562" }}>Second Harvest</span>
              <span aria-hidden="true" style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#A8AAAD" }} />
              <span style={{ fontWeight: 600, color: "#0E3562" }}>Brands for Canada</span>
              <span aria-hidden="true" style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#A8AAAD" }} />
              <span style={{ fontWeight: 600, color: "#0E3562" }}>Black Creek Community Health Centre</span>
              <span aria-hidden="true" style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#A8AAAD" }} />
              <span style={{ fontWeight: 600, color: "#0E3562" }}>CAFCAN</span>
              <span aria-hidden="true" style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#A8AAAD" }} />
              <span style={{ fontWeight: 600, color: "#0E3562" }}>JCA</span>
            </div>
          </section>

          {/* Market Hub feature */}
          <section className="rv" id="hub" style={{ marginTop: "56px", background: "#0E3562", color: "#fff", display: "flex", flexWrap: "wrap" }}>
            <div style={{ flex: "1 1 420px", padding: "40px" }}>
              <div style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "1.2px", color: "#C4D4E5" }}>
                THE NEXT CHAPTER
              </div>
              <h2
                style={{
                  margin: "8px 0 12px",
                  fontFamily: "'Bodoni Moda', serif",
                  fontSize: "clamp(30px, 3.4vw, 44px)",
                  lineHeight: 1.1,
                  color: "#fff",
                }}
              >
                A market, not a line.
              </h2>
              <p style={{ margin: "0 0 24px", fontSize: "15px", lineHeight: "24px", color: "#E8EEF4" }}>
                The Rhema Community Market Hub: 20,000 sq ft in North York where neighbours choose their own food and
                clothing, free or pay-what-you-can.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "28px", marginBottom: "26px" }}>
                <div>
                  <div style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 700, fontSize: "34px", lineHeight: "38px" }}>
                    1,200
                  </div>
                  <div style={{ fontSize: "12px", color: "#C4D4E5" }}>households a week by Year 3</div>
                </div>
                <div>
                  <div style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 700, fontSize: "34px", lineHeight: "38px" }}>
                    20,000
                  </div>
                  <div style={{ fontSize: "12px", color: "#C4D4E5" }}>sq ft, charity-owned</div>
                </div>
                <div>
                  <div style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 700, fontSize: "34px", lineHeight: "38px" }}>
                    2027
                  </div>
                  <div style={{ fontSize: "12px", color: "#C4D4E5" }}>first market, as early as fall</div>
                </div>
              </div>
              <Link
                href="/foodbank/market-hub"
                className="btn"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: "48px",
                  padding: "0 24px",
                  background: "#fff",
                  color: "#0E3562",
                  fontWeight: 700,
                  borderRadius: "2px",
                }}
              >
                Discover the Market Hub
              </Link>
            </div>
            <img
              className="kb"
              src="/foodbank/images/hub-exterior.jpg"
              alt="3-D concept model of the Rhema Community Market Hub building"
              style={{ flex: "1 1 380px", minWidth: 0, width: "100%", minHeight: "320px", objectFit: "cover", display: "block" }}
            />
          </section>
        </main>

        {/* Footer */}
        <footer style={{ marginTop: "64px", background: "#155196", color: "#fff" }}>
          <div
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "36px 24px 24px",
              display: "flex",
              flexWrap: "wrap",
              gap: "28px 64px",
            }}
          >
            <div style={{ flex: "1 1 260px" }}>
              <div style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 700, fontSize: "22px" }}>RHEMA FOOD BANK</div>
              <div style={{ fontSize: "13px", lineHeight: "20px", marginTop: "8px", color: "#E8EEF4" }}>
                300 Steeprock Dr., North York, ON M3J 2X1
                <br />
                416-496-1794 · info@rhemaonline.ca
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "13px" }}>
              <strong style={{ fontSize: "12px", letterSpacing: "1px" }}>FOOD BANK</strong>
              <a href="#help" style={{ color: "#fff" }}>
                Get help
              </a>
              <a href="#give" style={{ color: "#fff" }}>
                Donate
              </a>
              <a href="#volunteer" style={{ color: "#fff" }}>
                Volunteer
              </a>
              <a href="#hub" style={{ color: "#fff" }}>
                Market Hub
              </a>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "13px" }}>
              <strong style={{ fontSize: "12px", letterSpacing: "1px" }}>RHEMA</strong>
              <Link href={paths.about} style={{ color: "#fff" }}>
                About
              </Link>
              <Link href={paths.location} style={{ color: "#fff" }}>
                Visit us
              </Link>
              <Link href={paths.sermons} style={{ color: "#fff" }}>
                Sermons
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
              color: "#fff",
            }}
          >
            © 2026 Rhema Christian Ministries Canada Inc. ·{" "}
            <em>Rhema Canada Inc. is not affiliated with Rhema Bible Church or Kenneth Hagin Ministries Canada.</em>
          </div>
        </footer>
      </div>

      {/* Henry's story: video player */}
      <dialog
        ref={dialogRef}
        id="henryDialog"
        aria-label="Henry's story"
        onClick={(e) => {
          if (e.target === dialogRef.current) closeVideo();
        }}
        onClose={() => {
          videoRef.current?.pause();
        }}
        style={{
          padding: 0,
          border: 0,
          background: "transparent",
          maxWidth: "min(92vw, 440px)",
          width: "100%",
          overflow: "visible",
        }}
      >
        <div style={{ position: "relative", background: "#000" }}>
          <button
            type="button"
            id="henryClose"
            aria-label="Close video"
            onClick={closeVideo}
            style={{
              position: "absolute",
              top: "-48px",
              right: 0,
              width: "44px",
              height: "44px",
              border: 0,
              borderRadius: "50%",
              background: "#fff",
              color: "#1E2229",
              fontSize: "24px",
              lineHeight: "44px",
              cursor: "pointer",
            }}
          >
            ×
          </button>
          <video
            ref={videoRef}
            id="henryVideo"
            controls
            playsInline
            preload="none"
            poster="/foodbank/images/henry-poster.jpg"
            style={{
              display: "block",
              width: "100%",
              maxHeight: "82vh",
              aspectRatio: "392 / 848",
              background: "#000",
            }}
          >
            <source src="/foodbank/media/henry-testimonial.mp4" type="video/mp4" />
            {/* When captions are ready, add: <track kind="captions" src="/foodbank/media/henry-testimonial.en.vtt" srclang="en" label="English" default /> */}
          </video>
        </div>
      </dialog>
    </>
  );
}

RhemaFoodBankPage.getLayout = (page: React.ReactNode) => page;

export default RhemaFoodBankPage;
