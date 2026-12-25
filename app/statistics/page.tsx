"use client";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
} from "recharts";
const pie = [
  { name: "Won", value: 58 },
  { name: "Lost", value: 22 },
  { name: "Drawn", value: 6 },
];
const colors = ["#d4af37", "#5d4d64", "#3a293f"];
const runs = [
  { month: "Jan", runs: 410 },
  { month: "Feb", runs: 520 },
  { month: "Mar", runs: 480 },
  { month: "Apr", runs: 610 },
  { month: "May", runs: 590 },
  { month: "Jun", runs: 720 },
];
const players = [
  { name: "A. Shah", runs: 1248 },
  { name: "K. Singh", runs: 876 },
  { name: "D. Patel", runs: 721 },
  { name: "R. Khan", runs: 182 },
];
export default function StatisticsPage() {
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
          <span className="eyebrow">Performance lab</span>
          <h1 className="section-title">
            Club <span className="gold-text">statistics</span>
          </h1>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div
            className="stat-summary-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4,1fr)",
              gap: 12,
            }}
          >
            {[
              ["86", "Matches"],
              ["58", "Wins"],
              ["67%", "Win rate"],
              ["184", "Highest score"],
            ].map(([v, l]) => (
              <div key={l} className="glass" style={{ padding: 22 }}>
                <b
                  style={{
                    fontFamily: "Georgia",
                    fontSize: 32,
                    color: "#f4d477",
                  }}
                >
                  {v}
                </b>
                <div
                  style={{
                    fontSize: 10,
                    color: "#aaa2ae",
                    textTransform: "uppercase",
                    marginTop: 8,
                    letterSpacing: ".12em",
                  }}
                >
                  {l}
                </div>
              </div>
            ))}
          </div>
          <div
            className="stat-chart-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1.5fr",
              gap: 16,
              marginTop: 16,
            }}
          >
            <div className="card stat-chart" style={{ padding: 20, height: 360 }}>
              <span className="eyebrow">Match record</span>
              <ResponsiveContainer width="100%" height="90%">
                <PieChart>
                  <Pie
                    data={pie}
                    dataKey="value"
                    innerRadius={62}
                    outerRadius={95}
                    paddingAngle={3}
                  >
                    {pie.map((_, i) => (
                      <Cell key={i} fill={colors[i]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="card stat-chart" style={{ padding: 20, height: 360 }}>
              <span className="eyebrow">Runs over time</span>
              <ResponsiveContainer width="100%" height="90%">
                <LineChart data={runs}>
                  <XAxis dataKey="month" stroke="#777" />
                  <YAxis stroke="#777" />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="runs"
                    stroke="#d4af37"
                    strokeWidth={3}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div
            className="card stat-chart stat-scorers-chart"
            style={{ padding: 20, height: 390, marginTop: 16 }}
          >
            <span className="eyebrow">Top run scorers</span>
            <ResponsiveContainer width="100%" height="90%">
              <BarChart data={players} layout="vertical">
                <XAxis type="number" stroke="#777" />
                <YAxis dataKey="name" type="category" stroke="#aaa" />
                <Tooltip />
                <Bar dataKey="runs" fill="#d4af37" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>
    </main>
  );
}
