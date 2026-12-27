import Link from "next/link";
import { players } from "@/data/club";

export function generateStaticParams() {
  return players.map((player) => ({ id: player.id }));
}

export default async function PlayerProfile({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const player = players.find((item) => item.id === id) ?? players[0];

  return (
    <main>
      <section
        className="page-hero player-profile-hero"
        style={{
          minHeight: 620,
          alignItems: "flex-end",
          backgroundImage: `url("${player.image}")`,
        }}
      >
        <div className="container" style={{ paddingBottom: 45 }}>
          <div className="player-profile-kicker">
            ROYAL 11 • PLAYER #{player.number}
          </div>
          <h1 className="player-profile-name">{player.name}</h1>
          <span className="tag player-role">{player.role}</span>
        </div>
      </section>

      <section className="section">
        <div className="container player-profile-layout">
          <section
            className="glass player-info-panel"
            aria-labelledby="player-info-title"
          >
            <span className="eyebrow">The player</span>
            <h2 id="player-info-title" className="player-panel-title">
              Personal details
            </h2>
            <dl className="player-facts-grid">
              <div>
                <dt>Age</dt>
                <dd>{player.age ?? "Not provided"}</dd>
              </div>
              <div>
                <dt>NIC</dt>
                {/* <dd>{player.nic ? "••••••••" : "Not provided"}</dd> */}
                <dd>{player.nic || "Not provided"}</dd>
              </div>
              <div className="player-home-town">
                <dt>Home Town</dt>
                <dd>{player.homeTown ?? "Not provided"}</dd>
              </div>
              <div>
                <dt>Batting style</dt>
                <dd>{player.batting}</dd>
              </div>
              <div>
                <dt>Bowling style</dt>
                <dd>{player.bowling}</dd>
              </div>
            </dl>
          </section>

          <section aria-labelledby="career-title">
            <span className="eyebrow">On the field</span>
            <h2 id="career-title" className="player-panel-title">
              Career statistics
            </h2>
            <div className="player-career-grid">
              {[
                ["Matches", player.matches],
                ["Runs", player.runs],
                ["Wickets", player.wickets],
                ["Average", player.average],
                ["Strike Rate", player.strikeRate],
                ["Sixes", 42],
                ["Fours", 118],
                ["Best", "98*"],
              ].map(([label, value]) => (
                <div key={String(label)} className="card player-stat">
                  <b>{value}</b>
                  <span>{label}</span>
                </div>
              ))}
            </div>
            <Link
              href="/players"
              className="btn btn-outline"
              style={{ marginTop: 24 }}
            >
              Back to players
            </Link>
          </section>
        </div>
      </section>
    </main>
  );
}
