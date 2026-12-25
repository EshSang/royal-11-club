export default function AboutPage() {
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
          <span className="eyebrow">Our story</span>
          <h1 className="section-title">
            Built around
            <br />
            <span className="gold-text">team spirit</span>
          </h1>
        </div>
      </section>
      <section className="section">
        <div
          className="container about-layout"
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 70 }}
        >
          <div>
            <span className="eyebrow">Royal Eleven Cricket Club</span>
            <h2 className="section-title">
              Cricket with
              <br />
              <span className="gold-text">character.</span>
            </h2>
            <p className="section-copy">
              Royal 11 is presented here as a modern, community-focused
              cricket identity. This website provides a polished foundation for
              the club&apos;s story, team, fixtures and performance records.
            </p>
          </div>
          <div
            className="grid-lines"
            style={{
              border: "1px solid rgba(212,175,55,.15)",
              padding: 30,
              display: "grid",
              gap: 22,
            }}
          >
            {[
              [
                "01",
                "Our Vision",
                "To build a respected cricket culture driven by ambition, discipline and opportunity.",
              ],
              [
                "02",
                "Our Mission",
                "To develop players, inspire supporters and compete with pride in every format.",
              ],
              ["03", "Our Values", "Respect • Commitment • Unity • Excellence"],
            ].map(([n, t, c]) => (
              <div
                key={n}
                style={{
                  borderBottom: "1px solid rgba(255,255,255,.06)",
                  paddingBottom: 18,
                }}
              >
                <span style={{ color: "#d4af37", fontFamily: "Georgia" }}>
                  {n}
                </span>
                <h3
                  style={{
                    fontFamily: "Georgia",
                    fontSize: 22,
                    margin: "8px 0",
                  }}
                >
                  {t}
                </h3>
                <p style={{ color: "#aaa2ae", lineHeight: 1.6, margin: 0 }}>
                  {c}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
