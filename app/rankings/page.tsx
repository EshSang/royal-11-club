import { players } from "@/data/club";
export default function RankingsPage() {
  const ranked = [...players].sort((a, b) => b.runs - a.runs);
  return (
    <main>
      <section
        className="page-hero"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="container">
          <span className="eyebrow">Season 2026</span>
          <h1 className="section-title">
            Club <span className="gold-text">rankings</span>
          </h1>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div
            className="rankings-header"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "end",
              marginBottom: 20,
            }}
          >
            <h2
              className="section-title"
              style={{ fontSize: "clamp(1.7rem,4vw,3.4rem)" }}
            >
              Player leader board
            </h2>
            <span className="tag">Overall</span>
          </div>
          <div className="rankings-table-wrap" style={{ overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                minWidth: 760,
              }}
            >
              <thead>
                <tr
                  style={{
                    color: "#d4af37",
                    fontSize: 10,
                    textTransform: "uppercase",
                    letterSpacing: ".12em",
                  }}
                >
                  {[
                    "Rank",
                    "Player",
                    "Matches",
                    "Runs",
                    "Wickets",
                    // "Average",
                    // "Strike rate",
                    // "Points",
                  ].map((h) => (
                    <th
                      key={h}
                      style={{
                        textAlign: h === "Player" ? "left" : "right",
                        padding: 16,
                        borderBottom: "1px solid rgba(212,175,55,.18)",
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ranked.map((p, i) => (
                  <tr
                    key={p.id}
                    style={{
                      borderBottom: "1px solid rgba(255,255,255,.06)",
                      background:
                        i < 3
                          ? [
                              "rgba(212,175,55,.08)",
                              "rgba(180,180,180,.05)",
                              "rgba(180,116,66,.06)",
                            ][i]
                          : undefined,
                    }}
                  >
                    <td
                      style={{
                        padding: 16,
                        textAlign: "right",
                        fontFamily: "Georgia",
                        fontSize: 20,
                        color: i === 0 ? "#d4af37" : "#aaa2ae",
                      }}
                    >
                      {i + 1}
                    </td>
                    <td style={{ padding: 16, fontWeight: 800 }}>
                      <span style={{ color: "#d4af37", marginRight: 10 }}>
                        #{p.number}
                      </span>
                      {p.name}
                    </td>
                    <td style={{ padding: 16, textAlign: "right" }}>
                      {p.matches}
                    </td>
                    <td
                      style={{
                        padding: 16,
                        textAlign: "right",
                        color: "#f4d477",
                      }}
                    >
                      {p.runs}
                    </td>
                    <td style={{ padding: 16, textAlign: "right" }}>
                      {p.wickets}
                    </td>
                    {/* <td style={{ padding: 16, textAlign: "right" }}>
                      {p.average}
                    </td>
                    <td style={{ padding: 16, textAlign: "right" }}>
                      {p.strikeRate}
                    </td>
                    <td
                      style={{
                        padding: 16,
                        textAlign: "right",
                        fontWeight: 800,
                      }}
                    >
                      {920 - i * 74}
                    </td> */}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}
