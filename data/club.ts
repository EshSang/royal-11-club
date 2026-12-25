export interface Player {
  id: string;
  name: string;
  number: number;
  role: string;
  age: number | null;
  nic: string | null;
  homeTown: string | null;
  batting: string;
  bowling: string;
  matches: number;
  runs: number;
  wickets: number;
  average: number;
  strikeRate: number;
  image: string;
}

export const players: Player[] = [
  {
    id: "harshana-dilshan",
    name: "Harshana Dilshan",
    number: 11,
    role: "Captain • Batter • Wicket Keeper",
    age: 32,
    nic: "931940180V",
    homeTown: "Hanwella",
    batting: "Right hand",
    bowling: "Right-arm off break",
    matches: 38,
    runs: 1248,
    wickets: 18,
    average: 41.6,
    strikeRate: 132.4,
    image: "/images/players/harshanadilshan.png",
  },
  {
    id: "shamilan-ossen",
    name: "Shamilan Ossen",
    number: 7,
    role: "Batter • Bowler",
    age: 43,
    nic: "832930350V",
    homeTown: "Hanwella",
    batting: "Right hand",
    bowling: "Right-arm medium",
    matches: 34,
    runs: 876,
    wickets: 46,
    average: 35.04,
    strikeRate: 128.7,
    image: "/images/players/shamilanossen.png",
  },
  {
    id: "milan-ossen",
    name: "Milan Ossen",
    number: 19,
    role: "Batter",
    age: 46,
    nic: "198034705350",
    homeTown: "Meegoda",
    batting: "Right hand",
    bowling: "Right-arm fast",
    matches: 31,
    runs: 182,
    wickets: 52,
    average: 14.7,
    strikeRate: 88.2,
    image: "/images/players/milanossen.png",
  },
  {
    id: "akid-ossen",
    name: "Akid Ossen",
    number: 23,
    role: "Batter • Bowler",
    age: 16,
    nic: "Student ID",
    homeTown: "Hanwella",
    batting: "Right hand",
    bowling: "—",
    matches: 29,
    runs: 721,
    wickets: 0,
    average: 31.35,
    strikeRate: 119.8,
    image: "/images/players/akidossen.png",
  },
  
];
export const matches = [
  {
    id: "royal-vs-warriors",
    number: "Match 24",
    opponent: "Capital Warriors",
    date: "30 Dec 2026",
    time: "6:30 PM",
    venue: "Royal Cricket Ground",
    format: "T20",
    status: "Upcoming",
    scores: ["—", "—"],
  },
  {
    id: "royal-vs-strikers",
    number: "Match 23",
    opponent: "Metro Strikers",
    date: "21 Dec 2026",
    time: "7:00 PM",
    venue: "City Arena",
    format: "T20",
    status: "Won",
    scores: ["184/6", "176/8"],
    result: "Royal 11 won by 8 runs",
    pom: "Aarav Shah",
  },
  {
    id: "royal-vs-united",
    number: "Match 22",
    opponent: "Phoenix United",
    date: "14 Dec 2026",
    time: "5:30 PM",
    venue: "Phoenix Stadium",
    format: "T20",
    status: "Won",
    scores: ["162/5", "159/9"],
    result: "Royal 11 won by 3 runs",
    pom: "Kabir Singh",
  },
];
