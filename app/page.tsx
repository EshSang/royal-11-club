"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  MapPin,
  Users,
  Activity,
  Target,
} from "lucide-react";
import { players, matches } from "@/data/club";
import { previousMatches } from "@/data/previousMatches";
import {
  formatMatchDate,
  formatMatchTime,
  upcomingMatches,
} from "@/data/upcomingMatches";
import { galleryPhotos } from "@/data/gallery";

const playedMatchCount =
  previousMatches.length + matches.length;
const matchesWonCount =
  previousMatches.filter((match) => match.outcome === "Won").length +
  matches.filter((match) => match.status === "Won").length;
const matchesLostCount =
  previousMatches.filter((match) => match.outcome === "Lost").length +
  matches.filter((match) => match.status === "Lost").length;
const matchesDrawnCount =
  previousMatches.filter((match) => match.outcome === "Draw").length +
  matches.filter((match) => match.status === "Draw").length;
const nextUpcomingMatch = upcomingMatches[0];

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
function Countdown({ targetDate }: { targetDate: string }) {
  const target = new Date(targetDate).getTime();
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
            gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
            padding: "42px 0",
            textAlign: "center",
          }}
        >
          <Counter value={players.length} label="Total Players" />
          {/* <Counter value={playedMatchCount} label="Matches Played" /> */}
          {/* <Counter value={matchesWonCount} label="Matches Won" />
          <Counter value={matchesLostCount} label="Matches Lost" />
          <Counter value={matchesDrawnCount} label="Matches Drawn" /> */}

          <Counter value={19} label="Matches Played" />
          <Counter value={14} label="Matches Won" />
          <Counter value={4} label="Matches Lost" />
          <Counter value={1} label="Matches Drawn" />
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
          {nextUpcomingMatch ? (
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
                  <span className="tag">
                    {nextUpcomingMatch.format} • {nextUpcomingMatch.number}
                  </span>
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
                      {nextUpcomingMatch.opponentShortName}
                    </div>
                    <b style={{ display: "block", marginTop: 10 }}>
                      {nextUpcomingMatch.opponent}
                    </b>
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
                    {formatMatchDate(nextUpcomingMatch.dateTime)} •{" "}
                    {formatMatchTime(nextUpcomingMatch.dateTime)}
                  </span>
                  <span style={{ display: "flex", gap: 6 }}>
                    <MapPin size={15} />
                    {nextUpcomingMatch.venue}
                  </span>
                </div>
              </div>
              <Countdown targetDate={nextUpcomingMatch.dateTime} />
            </div>
          ) : (
            <div className="glass home-match-card" style={{ padding: "32px" }}>
              No upcoming matches scheduled.
            </div>
          )}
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

      <section className="section grid-lines" style={{ background: "#160e1a" }}>
        <div className="container">
          <div
            className="home-featured-header"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "end",
              gap: 24,
              marginBottom: 24,
            }}
          >
            <div>
              <span className="eyebrow">Beyond the boundary</span>
              <h2 className="section-title">
                More than <span className="gold-text">the game.</span>
              </h2>
            </div>
            <Link href="/about" className="btn btn-outline">
              Discover our story
            </Link>
          </div>
          <p className="section-copy" style={{ margin: "0 0 30px" }}>
            We develop players, inspire supporters and compete with pride —
            guided by respect, commitment and unity.
          </p>
          <div
            className="featured-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
              gap: 16,
            }}
          >
            {[
              {
                icon: Users,
                title: "Develop players",
                description:
                  "Creating opportunity for players to grow through discipline and ambition.",
              },
              {
                icon: Activity,
                title: "Inspire supporters",
                description:
                  "Building a respected cricket culture that brings our community together.",
              },
              {
                icon: Target,
                title: "Compete with pride",
                description:
                  "Taking respect, commitment and unity into every format we play.",
              },
            ].map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="card home-pillar-card"
                style={{
                  minHeight: 220,
                  padding: 24,
                }}
              >
                <Icon size={24} color="#d4af37" strokeWidth={1.7} />
                <h3
                  style={{
                    margin: "24px 0 10px",
                    fontFamily: "Georgia",
                    fontSize: 22,
                  }}
                >
                  {title}
                </h3>
                <p
                  style={{
                    margin: 0,
                    color: "#aaa2ae",
                    fontSize: 13,
                    lineHeight: 1.7,
                  }}
                >
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "#160e1a" }}>
        <div className="container">
          <div
            className="home-featured-header"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "end",
              gap: 24,
              marginBottom: 28,
            }}
          >
            <div>
              <span className="eyebrow">Royal 11 in frame</span>
              <h2 className="section-title" style={{ marginBottom: 0 }}>
                Gallery <span className="gold-text">moments</span>
              </h2>
            </div>
            <Link href="/gallery" className="btn btn-outline">
              Explore gallery <ArrowRight size={16} />
            </Link>
          </div>
          <div
            className="home-gallery-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1.4fr 1fr 1fr",
              gridTemplateRows: "230px 230px",
              gap: 10,
            }}
          >
            {galleryPhotos.slice(0, 5).map((photo, i) => (
              <Link
                key={photo.src}
                href="/gallery"
                className="home-gallery-card"
                aria-label={`View ${photo.title} in the gallery`}
                style={{
                  gridColumn: i === 0 ? "1" : undefined,
                  gridRow: i === 0 ? "1 / span 2" : undefined,
                }}
              >
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  sizes="(max-width: 760px) 50vw, (max-width: 1100px) 33vw, 40vw"
                  className="home-gallery-image"
                />
                <span className="home-gallery-caption">
                  <span className="home-gallery-category">{photo.category}</span>
                  <span className="home-gallery-title">{photo.title}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
