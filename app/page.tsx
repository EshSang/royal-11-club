"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  MapPin,
  Trophy,
  Users,
  Activity,
  Target,
} from "lucide-react";
import { players, matches } from "@/data/club";

function Counter({
  value,
  label,
  suffix = "",
}: {
  value: number;
  label: string;
  suffix?: string;
}) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = Math.max(1, Math.floor(value / 50));
    const id = setInterval(() => {
      start += step;
      if (start >= value) {
        setN(value);
        clearInterval(id);
      } else setN(start);
    }, 25);
    return () => clearInterval(id);
  }, [value]);
  return (
    <div>
      <div
        style={{
          fontFamily: "Georgia",
          fontSize: "clamp(2rem,4vw,3.4rem)",
          lineHeight: 1,
          color: "#f4d477",
        }}
      >
        {n}
        {suffix}
      </div>
      <div
        style={{
          color: "#a9a1ae",
          fontSize: 11,
          textTransform: "uppercase",
          letterSpacing: ".16em",
          marginTop: 12,
        }}
      >
        {label}
      </div>
    </div>
  );
}
function Countdown() {
  const [target] = useState(() => new Date("2026-12-30T18:30:00").getTime());
  const [now, setNow] = useState(0);
  useEffect(() => {
    const update = () => setNow(Date.now());
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);
  const d = now ? Math.max(0, target - now) : 0;
  const days = Math.floor(d / 86400000),
    hrs = Math.floor((d % 86400000) / 3600000),
    mins = Math.floor((d % 3600000) / 60000),
    secs = Math.floor((d % 60000) / 1000);
  return (
    <div className="countdown-grid" style={{ display: "flex", gap: 8 }}>
      {[
        [days, "DAYS"],
        [hrs, "HRS"],
        [mins, "MIN"],
        [secs, "SEC"],
      ].map(([v, l]) => (
        <div
          key={String(l)}
          className="countdown-tile"
          style={{
            width: 64,
            height: 64,
            border: "1px solid rgba(212,175,55,.22)",
            display: "grid",
            placeItems: "center",
            background: "rgba(16,11,20,.7)",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <b
              style={{ fontFamily: "Georgia", fontSize: 19, color: "#f4d477" }}
            >
              {String(v).padStart(2, "0")}
            </b>
            <div style={{ fontSize: 8, color: "#918895", marginTop: 3 }}>
              {l}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <section
        className="home-hero"
        style={{
          minHeight: "min(760px, 100svh)",
          height: "100svh",
          maxHeight: "900px",
          position: "relative",
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
          background:
            "url('https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1800&q=90') center/cover",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(90deg,rgba(16,11,20,.95) 0%,rgba(28,11,37,.72) 48%,rgba(16,11,20,.25) 100%),linear-gradient(0deg,rgba(16,11,20,.8),transparent 50%)",
          }}
        />
        <div
          className="container"
          style={{ position: "relative", zIndex: 2, paddingTop: 70 }}
        >
          <div className="tag" style={{ marginBottom: 24 }}>
            Royal Eleven Cricket Club
          </div>
          <h1
            className="home-hero-title"
            style={{
              fontFamily: "Georgia",
              fontSize: "clamp(2.2rem,8vw,7.8rem)",
              lineHeight: 1.10,
              maxWidth: 800,
              letterSpacing: "-.055em",
              margin: "0 0 28px",
              // textTransform: "uppercase",
              textWrap: "balance",
            }}
          >
            We play with pride.
            <br />
            <span className="gold-text">We play to win.</span>
          </h1>
          <p
            style={{
              fontSize: "clamp(1rem,2vw,1.35rem)",
              letterSpacing: ".12em",
              color: "#ded7df",
              marginBottom: 34,
            }}
          >
            ONE TEAM. ONE DREAM. ONE ROYAL LEGACY.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link href="/players" className="btn btn-primary">
              Explore Our Team <ArrowRight size={16} />
            </Link>
            <Link href="/matches" className="btn btn-outline">
              Upcoming Matches
            </Link>
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            right: "5%",
            bottom: 40,
            writingMode: "vertical-rl",
            fontSize: 9,
            letterSpacing: ".34em",
            color: "#d4af37",
          }}
        >
          EST. • ROYAL LEGACY • EST.
        </div>
      </section>

      <section
        className="grid-lines"
        style={{
          background: "#160e1a",
          borderTop: "1px solid rgba(212,175,55,.12)",
          borderBottom: "1px solid rgba(212,175,55,.12)",
        }}
      >
        <div
          className="container home-stats-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(5,1fr)",
            padding: "42px 0",
            textAlign: "center",
          }}
        >
          <Counter value={24} label="Total Players" />
          <Counter value={86} label="Matches Played" />
          <Counter value={58} label="Matches Won" />
          <Counter value={67} label="Win %" suffix="%" />
          <Counter value={12} label="Tournaments" />
        </div>
      </section>

      <section className="section">
        <div
          className="container home-upcoming-layout"
          style={{
            display: "grid",
            gridTemplateColumns: ".72fr 1.28fr",
            gap: 70,
            alignItems: "center",
          }}
        >
          <div>
            <span className="eyebrow">The next challenge</span>
            <h2 className="section-title">
              Own the
              <br />
              <span className="gold-text">moment.</span>
            </h2>
            <p className="section-copy">
              A night under the lights. One XI. A single focus — the next
              victory.
            </p>
          </div>
          <div
            className="glass home-match-card"
            style={{
              padding: "32px",
              display: "grid",
              gridTemplateColumns: "1fr auto",
              gap: 24,
              alignItems: "center",
            }}
          >
            <div>
              <div
                className="home-match-details"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 20,
                }}
              >
                <span className="tag">T20 • Match 24</span>
                <span style={{ fontSize: 11, color: "#70c98c" }}>
                  ● CONFIRMED
                </span>
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 60px 1fr",
                  alignItems: "center",
                  textAlign: "center",
                }}
              >
                <div>
                  <div
                    style={{
                      width: 74,
                      height: 74,
                      border: "1px solid #d4af37",
                      borderRadius: "50%",
                      display: "grid",
                      placeItems: "center",
                      margin: "auto",
                      background: "#301238",
                      fontFamily: "Georgia",
                      fontWeight: 900,
                    }}
                  >
                    R11
                  </div>
                  <b style={{ display: "block", marginTop: 10 }}>ROYAL 11</b>
                </div>
                <div
                  style={{
                    color: "#d4af37",
                    fontFamily: "Georgia",
                    fontSize: 20,
                  }}
                >
                  VS
                </div>
                <div>
                  <div
                    style={{
                      width: 74,
                      height: 74,
                      border: "1px solid #777",
                      borderRadius: "50%",
                      display: "grid",
                      placeItems: "center",
                      margin: "auto",
                      background: "#201a23",
                      fontFamily: "Georgia",
                      fontWeight: 900,
                    }}
                  >
                    CW
                  </div>
                  <b style={{ display: "block", marginTop: 10 }}>WARRIORS</b>
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  gap: 18,
                  justifyContent: "center",
                  marginTop: 22,
                  color: "#aaa2ae",
                  fontSize: 12,
                }}
              >
                <span style={{ display: "flex", gap: 6 }}>
                  <CalendarDays size={15} />
                  30 Dec 2026
                </span>
                <span style={{ display: "flex", gap: 6 }}>
                  <MapPin size={15} />
                  Royal Ground
                </span>
              </div>
            </div>
            <Countdown />
          </div>
        </div>
      </section>

      <section className="section grid-lines" style={{ background: "#160e1a" }}>
        <div className="container">
          <div
            className="home-featured-header"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "end",
              marginBottom: 34,
            }}
          >
            <div>
              <span className="eyebrow">Selected XI</span>
              <h2 className="section-title" style={{ marginBottom: 0 }}>
                Featured <span className="gold-text">players</span>
              </h2>
            </div>
            <Link href="/players" className="btn btn-outline">
              View All Players
            </Link>
          </div>
          <div
            className="featured-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4,1fr)",
              gap: 16,
            }}
          >
            {players.map((p) => (
              <Link
                href={`/players/${p.id}`}
                key={p.id}
                className="card"
                style={{ overflow: "hidden" }}
              >
                <div
                  style={{
                    height: 330,
                    position: "relative",
                    background: "#25172a",
                  }}
                >
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="(max-width:760px) calc(100vw - 32px), (max-width:1100px) 50vw, 25vw"
                    style={{
                      objectFit: "contain",
                      objectPosition: "center top",
                      filter: "saturate(.75)",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: "auto 0 0",
                      height: "55%",
                      background: "linear-gradient(transparent,#160e1a)",
                    }}
                  />
                  <b
                    style={{
                      position: "absolute",
                      right: 12,
                      top: 12,
                      fontFamily: "Georgia",
                      fontSize: 28,
                      color: "#d4af37",
                    }}
                  >
                    {String(p.number).padStart(2, "0")}
                  </b>
                  <div style={{ position: "absolute", bottom: 18, left: 18 }}>
                    <div
                      style={{
                        fontSize: 10,
                        color: "#d4af37",
                        textTransform: "uppercase",
                        letterSpacing: ".14em",
                      }}
                    >
                      {p.role}
                    </div>
                    <h3
                      style={{
                        fontFamily: "Georgia",
                        fontSize: 22,
                        margin: "7px 0 0",
                      }}
                    >
                      {p.name}
                    </h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div
          className="container home-results-layout"
          style={{
            display: "grid",
            gridTemplateColumns: "1.25fr .75fr",
            gap: 24,
          }}
        >
          <div>
            <span className="eyebrow">Latest from the pitch</span>
            <h2 className="section-title">
              Recent <span className="gold-text">results</span>
            </h2>
            {matches.slice(1).map((m) => (
              <div
                key={m.id}
                className="card home-result-card"
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr auto",
                  alignItems: "center",
                  padding: "24px",
                  marginBottom: 12,
                }}
              >
                <div>
                  <div style={{ fontSize: 11, color: "#d4af37" }}>{m.date}</div>
                  <h3 style={{ fontFamily: "Georgia", margin: "8px 0" }}>
                    ROYAL 11 <span style={{ color: "#777" }}>vs</span>{" "}
                    {m.opponent}
                  </h3>
                  <div style={{ fontSize: 12, color: "#aaa2ae" }}>
                    Player of the Match:{" "}
                    <b style={{ color: "#fff" }}>{m.pom}</b>
                  </div>
                </div>
                <div className="home-result-score" style={{ textAlign: "right" }}>
                  <b style={{ color: "#70c98c" }}>{m.result}</b>
                  <div
                    style={{
                      fontSize: 20,
                      marginTop: 8,
                      fontFamily: "Georgia",
                    }}
                  >
                    {m.scores[0]} <span style={{ color: "#777" }}>/</span>{" "}
                    {m.scores[1]}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div>
            <span className="eyebrow">Season highlights</span>
            <h2 className="section-title">
              By the <span className="gold-text">numbers</span>
            </h2>
            {[
              [Trophy, "1248", "Highest runs", "A. Shah"],
              [Activity, "52", "Most wickets", "R. Khan"],
              [Target, "98*", "Highest score", "A. Shah"],
              [Users, "6/18", "Best bowling", "R. Khan"],
            ].map(([Icon, value, label, name]) => {
              const I = Icon as typeof Trophy;
              return (
                <div
                  key={String(label)}
                  className="card"
                  style={{
                    padding: "18px",
                    marginBottom: 12,
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                  }}
                >
                  <I size={24} color="#d4af37" />
                  <div>
                    <b style={{ fontFamily: "Georgia", fontSize: 20 }}>
                      {String(value)}
                    </b>
                    <div
                      style={{ fontSize: 11, color: "#aaa2ae", marginTop: 3 }}
                    >
                      {String(label)} • {String(name)}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "#160e1a" }}>
        <div className="container">
          <span className="eyebrow">Royal 11 in frame</span>
          <h2 className="section-title">
            Gallery <span className="gold-text">moments</span>
          </h2>
          <div
            className="home-gallery-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1.4fr 1fr 1fr",
              gridTemplateRows: "230px 230px",
              gap: 10,
            }}
          >
            {[
              ["1531415074968-036ba1b575da", "900"],
              ["1540747913346-19e32dc3e97e", "600"],
              ["1624526267942-ab0ff8a3e972", "600"],
              ["1594470117722-de4b9a02ebba", "600"],
              ["1562077772-3bd90403f433", "600"],
            ].map(([photo, width], i) => (
              <div
                key={photo}
                style={{
                  position: "relative",
                  gridColumn: i === 0 ? "1" : i === 3 ? "2" : undefined,
                  gridRow:
                    i === 0
                      ? "1 / span 2"
                      : i === 4
                        ? "2"
                        : i === 3
                          ? "1"
                          : undefined,
                  overflow: "hidden",
                }}
              >
                <Image
                  src={`https://images.unsplash.com/photo-${photo}?auto=format&fit=crop&w=${width}&q=85`}
                  alt="Royal 11 cricket moment"
                  fill
                  sizes="33vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
