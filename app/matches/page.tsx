"use client";
import { useState } from "react";
import { matches } from "@/data/club";
export default function MatchesPage() {
  const [tab, setTab] = useState("Upcoming");
  const shown = matches.filter((m) =>
    tab === "Upcoming"
      ? m.status === "Upcoming"
      : tab === "Live"
        ? m.status === "Live"
        : m.status === "Won",
  );
  return (
    <main>
      <section
        className="page-hero"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="container">
          <span className="eyebrow">Match center</span>
          <h1 className="section-title">
            Fixtures & <span className="gold-text">results</span>
          </h1>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div
            style={{
              display: "flex",
              gap: 10,
              borderBottom: "1px solid rgba(212,175,55,.12)",
              marginBottom: 28,
            }}
          >
            {/* {["Upcoming", "Live", "Previous"].map((t) => ( */}
            {["Upcoming", "Previous"].map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                style={{
                  cursor: "pointer",
                  border: 0,
                  borderBottom:
                    tab === t ? "2px solid #d4af37" : "2px solid transparent",
                  background: "transparent",
                  color: tab === t ? "#fff" : "#aaa2ae",
                  padding: "14px 18px",
                  textTransform: "uppercase",
                  fontSize: 11,
                  letterSpacing: ".15em",
                }}
              >
                {t}
              </button>
            ))}
          </div>
          {shown.length ? (
            shown.map((m) => (
              <article
                key={m.id}
                className="card match-card"
                style={{
                  padding: "26px",
                  display: "grid",
                  gridTemplateColumns: "1fr 1.2fr 1fr",
                  gap: 20,
                  alignItems: "center",
                  marginBottom: 14,
                }}
              >
                <div className="match-card-meta">
                  <span className="tag">{m.format}</span>
                  <div
                    className="match-card-date"
                    style={{ fontSize: 11, color: "#aaa2ae", marginTop: 12 }}
                  >
                    {m.number} • {m.date}
                  </div>
                </div>
                <div className="match-card-opponent" style={{ textAlign: "center" }}>
                  <b style={{ fontFamily: "Georgia", fontSize: 20 }}>
                    ROYAL 11 <span style={{ color: "#777" }}>vs</span>{" "}
                    {m.opponent}
                  </b>
                  <div style={{ fontSize: 12, color: "#aaa2ae", marginTop: 8 }}>
                    {m.venue} • {m.time}
                  </div>
                </div>
                <div className="match-card-result" style={{ textAlign: "right" }}>
                  <span
                    style={{
                      color: m.status === "Won" ? "#70c98c" : "#d4af37",
                      fontSize: 12,
                    }}
                  >
                    {m.status}
                  </span>
                  <div style={{ fontFamily: "Georgia", marginTop: 8 }}>
                    {m.status === "Upcoming" ? "Match scheduled" : m.result}
                  </div>
                  {m.status === "Won" && (
                    <div
                      style={{ fontSize: 12, color: "#aaa2ae", marginTop: 5 }}
                    >
                      {m.scores[0]} / {m.scores[1]}
                    </div>
                  )}
                </div>
              </article>
            ))
          ) : (
            <div
              style={{
                border: "1px solid rgba(212,175,55,.12)",
                padding: "70px",
                textAlign: "center",
                color: "#aaa2ae",
              }}
            >
              No matches in this view.
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
