"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search } from "lucide-react";
import { players } from "@/data/club";
export default function PlayersPage() {
  const [role, setRole] = useState("All Players");
  const [query, setQuery] = useState("");
  const roleMatch = (p: (typeof players)[number]) =>
    role === "All Players" ||
    (role === "Batsmen" && p.role.includes("Batter")) ||
    (role === "Bowlers" && p.role.includes("Bowler")) ||
    (role === "All-Rounders" && p.role.includes("All-Rounder")) ||
    (role === "Wicket Keepers" && p.role.includes("Wicket"));
  const shown = players.filter(
    (p) =>
      roleMatch(p) &&
      `${p.name} ${p.number}`.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <main>
      <section
        className="page-hero"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="container">
          <span className="eyebrow">The Royal XI</span>
          <h1 className="section-title">
            Our <span className="gold-text">players</span>
          </h1>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: 16,
              flexWrap: "wrap",
              marginBottom: 30,
            }}
          >
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {[
                "All Players",
                "Batsmen",
                "Bowlers",
                "All-Rounders",
                "Wicket Keepers",
              ].map((r) => (
                <button
                  key={r}
                  onClick={() => setRole(r)}
                  className="btn"
                  style={{
                    minHeight: 40,
                    cursor: "pointer",
                    background: role === r ? "#d4af37" : "transparent",
                    color: role === r ? "#160e1a" : "#d4af37",
                    borderColor: "rgba(212,175,55,.35)",
                  }}
                >
                  {r}
                </button>
              ))}
            </div>
            <label
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                border: "1px solid rgba(212,175,55,.24)",
                padding: "0 12px",
                height: 42,
              }}
            >
              <Search size={16} color="#d4af37" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name or number"
                style={{
                  background: "transparent",
                  border: 0,
                  color: "white",
                  outline: "none",
                }}
              />
            </label>
          </div>
          {shown.length ? (
            <div
              className="player-directory-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4,1fr)",
                gap: 16,
              }}
            >
              {shown.map((p) => (
                <Link
                  href={`/players/${p.id}`}
                  key={p.id}
                  className="card"
                  style={{ overflow: "hidden" }}
                >
                  <div
                    className="player-card-image"
                    style={{ height: 300, position: "relative" }}
                  >
                    {/* <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      sizes="(max-width:520px) 50vw, (max-width:1100px) 50vw, 25vw"
                      style={{
                        objectFit: "contain",
                        transform: "scale(0.9)",
                        background: "transparent",
                        overflow: "hidden",
                      }} */}

          
                        <Image
                          src={p.image}
                          alt={p.name}
                          fill
                          priority
                          sizes="(max-width: 520px) 50vw, 25vw"
                          className="object-contain"
                
                      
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
                      {p.number}
                    </b>
                  </div>
                  <div style={{ padding: 18 }}>
                    <h3
                      style={{
                        fontFamily: "Georgia",
                        fontSize: "clamp(1.2rem,2vw,1.55rem)",
                        lineHeight: 1.1,
                        margin: "0 0 10px",
                        color: "#fff",
                      }}
                    >
                      {p.name}
                    </h3>
                    <span className="tag player-role">{p.role}</span>
                    <div className="player-card-facts">
                      <div>
                        <span>Age</span>
                        <b>{p.age ?? "Not provided"}</b>
                      </div>
                      <div>
                        <span>NIC</span>
                        <b>{p.nic ? "••••••••" : "Not provided"}</b>
                      </div>
                      <div className="player-home-town">
                        <span>Home Town</span>
                        <b>{p.homeTown ?? "Not provided"}</b>
                      </div>
                    </div>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(3,1fr)",
                        fontSize: 11,
                        color: "#aaa2ae",
                        borderTop: "1px solid rgba(255,255,255,.07)",
                        paddingTop: 12,
                        marginTop: 14,
                      }}
                    >
                      <span>
                        <b
                          style={{
                            display: "block",
                            color: "#fff",
                            fontSize: 15,
                          }}
                        >
                          {p.matches}
                        </b>
                        Matches
                      </span>
                      <span>
                        <b
                          style={{
                            display: "block",
                            color: "#fff",
                            fontSize: 15,
                          }}
                        >
                          {p.runs}
                        </b>
                        Runs
                      </span>{" "}
                      <span>
                        <b
                          style={{
                            display: "block",
                            color: "#fff",
                            fontSize: 15,
                          }}
                        >
                          {p.wickets}
                        </b>
                        Wickets
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div
              style={{
                padding: "80px 20px",
                textAlign: "center",
                border: "1px solid rgba(212,175,55,.12)",
              }}
            >
              No players found.
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
