"use client";
import { useState } from "react";
import { previousMatches } from "@/data/previousMatches";
import {
  formatMatchDate,
  formatMatchTime,
  upcomingMatches,
} from "@/data/upcomingMatches";

export default function MatchesPage() {
  const [tab, setTab] = useState("Upcoming");
  const upcoming = upcomingMatches;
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
          {tab === "Previous" ? (
            <div className="previous-match-list">
              <p className="previous-match-count">
                {previousMatches.length} previous match reports
              </p>
              {previousMatches.map((match) => (
                <article className="card previous-match-card" key={match.id}>
                  <div className="previous-match-header">
                    <div>
                      <span className="tag">{match.format}</span>
                      {match.tournament && (
                        <span className="previous-match-tournament">
                          {match.tournament}
                        </span>
                      )}
                      <p className="previous-match-date">
                        {match.date}
                        {match.time ? ` • ${match.time}` : ""}
                      </p>
                    </div>
                    <span
                      className={`previous-match-outcome previous-match-outcome-${match.outcome.toLowerCase()}`}
                    >
                      {match.outcome}
                    </span>
                  </div>
                  {match.club && (
                    <p className="previous-match-club">{match.club}</p>
                  )}
                  {match.title && (
                    <p className="previous-match-title">{match.title}</p>
                  )}
                  <div className="previous-match-scoreboard">
                    {match.innings.map((innings) => (
                      <div className="previous-match-team" key={innings.team}>
                        <div className="previous-match-team-name">
                          {innings.team}
                        </div>
                        <div className="previous-match-score">
                          {innings.score}
                        </div>
                        <div className="previous-match-overs">
                          {innings.overs} overs
                        </div>
                      </div>
                    ))}
                  </div>
                  <div
                    className={`previous-match-result previous-match-result-${match.outcome.toLowerCase()}`}
                  >
                    <strong>{match.result}</strong>
                    {match.playerOfTheMatch && (
                      <span>
                        Player of the Match: {match.playerOfTheMatch}
                      </span>
                    )}
                  </div>
                  <details className="previous-match-details">
                    <summary>View match details and score summary</summary>
                    <div className="previous-match-detail-content">
                      <section>
                        <h3>Match information</h3>
                        <dl className="previous-match-info">
                          {[
                            ["Match format", match.format],
                            ["Scheduled overs", match.overs],
                            ["Venue", match.venue],
                            ["Tournament", match.tournament],
                            ["Club", match.club],
                            ["Match title", match.title],
                            ["Organiser", match.organiser],
                            ["Date & time", [match.date, match.time].filter(Boolean).join(" ")],
                            ["Toss", match.toss],
                            ["Scorer", match.scorer],
                            ["Match ID", match.matchId],
                            ["Player of the Match", match.playerOfTheMatch],
                          ]
                            .filter((item): item is [string, string] => Boolean(item[1]))
                            .map(([label, value]) => (
                              <div className="previous-match-info-row" key={label}>
                                <dt>{label}</dt>
                                <dd>{value}</dd>
                              </div>
                            ))}
                        </dl>
                      </section>
                      <section>
                        <h3>Match summary</h3>
                        <div className="previous-match-innings">
                          {match.innings.map((innings) => (
                            <div
                              className="previous-match-innings-card"
                              key={innings.team}
                            >
                              <div className="previous-match-innings-heading">
                                <strong>{innings.team}</strong>
                                <span>
                                  {innings.score} ({innings.overs})
                                </span>
                              </div>
                              <div className="previous-match-performances">
                                <div>
                                  <h4>Top batters</h4>
                                  {innings.batters.map((player) => (
                                    <div
                                      className="previous-match-performance"
                                      key={player.name}
                                    >
                                      <span>{player.name}</span>
                                      <strong>{player.figures}</strong>
                                    </div>
                                  ))}
                                </div>
                                <div>
                                  <h4>Top bowlers</h4>
                                  {innings.bowlers.map((player) => (
                                    <div
                                      className="previous-match-performance"
                                      key={player.name}
                                    >
                                      <span>{player.name}</span>
                                      <strong>{player.figures}</strong>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </section>
                    </div>
                  </details>
                </article>
              ))}
            </div>
          ) : upcoming.length ? (
            upcoming.map((match) => (
              <article
                key={match.id}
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
                  <span className="tag">{match.format}</span>
                  <div
                    className="match-card-date"
                    style={{ fontSize: 11, color: "#aaa2ae", marginTop: 12 }}
                  >
                    {match.number} • {formatMatchDate(match.dateTime)}
                  </div>
                </div>
                <div className="match-card-opponent" style={{ textAlign: "center" }}>
                  <b style={{ fontFamily: "Georgia", fontSize: 20 }}>
                    ROYAL 11 <span style={{ color: "#777" }}>vs</span>{" "}
                    {match.opponent}
                  </b>
                  <div style={{ fontSize: 12, color: "#aaa2ae", marginTop: 8 }}>
                    {match.venue} • {formatMatchTime(match.dateTime)}
                  </div>
                </div>
                <div className="match-card-result" style={{ textAlign: "right" }}>
                  <span style={{ color: "#d4af37", fontSize: 12 }}>
                    {match.status}
                  </span>
                  <div style={{ fontFamily: "Georgia", marginTop: 8 }}>
                    Match scheduled
                  </div>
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
