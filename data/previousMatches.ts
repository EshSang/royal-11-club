export interface MatchPerformance {
  name: string;
  figures: string;
}

export interface MatchInningsSummary {
  team: string;
  score: string;
  overs: string;
  batters: MatchPerformance[];
  bowlers: MatchPerformance[];
}

export interface PreviousMatch {
  id: string;
  date: string;
  time?: string;
  format: string;
  overs: string;
  venue?: string;
  tournament?: string;
  club?: string;
  title?: string;
  organiser?: string;
  toss?: string;
  scorer?: string;
  matchId?: string;
  result: string;
  outcome: "Won" | "Lost" | "Abandoned";
  playerOfTheMatch?: string;
  innings: [MatchInningsSummary, MatchInningsSummary];
}

export const previousMatches: PreviousMatch[] = [
  {
    id: "kbm-valliants-2026-12-05",
    date: "5 Dec 2026",
    time: "09:55 AM",
    format: "Club Cricket",
    overs: "45",
    venue: "Hanwella",
    organiser: "Samitha Dulaj",
    title: "Open Match",
    toss: "KBM CC opted to bat",
    scorer: "Samitha Dulaj",
    matchId: "pmjy1033",
    result: "Valliants Cricket Club won by 1 wicket",
    outcome: "Lost",
    playerOfTheMatch: "Lakshan Hettiarachchi",
    innings: [
      {
        team: "KBM CC",
        score: "156/10",
        overs: "27.0",
        batters: [
          { name: "Gayan Duminda", figures: "42 (44)" },
          { name: "Dulanka Pushpakumara", figures: "29 (32)" },
          { name: "Nipun Madhurasinghe", figures: "25 (17)" },
        ],
        bowlers: [
          { name: "Savinda Sithum", figures: "3-25" },
          { name: "Madhuranga", figures: "3-28" },
          { name: "Kapila", figures: "2-28" },
        ],
      },
      {
        team: "Valliants Cricket Club",
        score: "159/9",
        overs: "32.0",
        batters: [
          { name: "Lakshan Hettiarachchi", figures: "68 (27)" },
          { name: "Thewidu Waduge", figures: "31* (69)" },
          { name: "Amishka Waduge", figures: "18 (12)" },
        ],
        bowlers: [
          { name: "Gayan Sudarshana", figures: "3-45" },
          { name: "Manoj Eranda", figures: "2-15" },
          { name: "Saman Kumara", figures: "2-30" },
        ],
      },
    ],
  },
  {
    id: "royal-11-kbm-2026-11-22",
    date: "22 Nov 2026",
    time: "10:20 AM",
    format: "Club Cricket",
    overs: "40",
    organiser: "Samitha Dulaj",
    title: "Open Match",
    toss: "The Royal 11 opted to bat",
    scorer: "Samitha Dulaj",
    matchId: "ssvb4812",
    result: "KBM CC won by 1 wicket",
    outcome: "Lost",
    playerOfTheMatch: "Supun Madhuranga",
    innings: [
      {
        team: "The Royal 11",
        score: "134/10",
        overs: "38.4",
        batters: [
          { name: "Kovida Kaushalya", figures: "30 (53)" },
          { name: "Shamilan Ossen", figures: "17 (19)" },
          { name: "Sithma Hansaja", figures: "17* (75)" },
        ],
        bowlers: [
          { name: "Supun Madhuranga", figures: "3-26" },
          { name: "Gayan Sudarshana", figures: "2-10" },
          { name: "Shiran Pethum", figures: "2-28" },
        ],
      },
      {
        team: "KBM CC",
        score: "136/9",
        overs: "30.3",
        batters: [
          { name: "Thusitha Nuwana", figures: "25* (35)" },
          { name: "Gayan Sudarshana", figures: "20 (27)" },
          { name: "Nipun Madhurasinghe", figures: "19 (33)" },
        ],
        bowlers: [
          { name: "Kushran Harish", figures: "4-22" },
          { name: "Shamilan Ossen", figures: "3-31" },
          { name: "Akid Ossen", figures: "1-24" },
        ],
      },
    ],
  },
  {
    id: "royal-11-venture-2026-10-25",
    date: "25 Oct 2026",
    time: "05:34 AM UTC",
    format: "Not specified",
    overs: "Not specified",
    venue: "Horana Meewalapalana Ground, Horana",
    toss: "The Royal 11 Cricket Club opted to bat",
    result: "Abandoned",
    outcome: "Abandoned",
    innings: [
      {
        team: "The Royal 11 Cricket Club",
        score: "172/7",
        overs: "27.0",
        batters: [
          { name: "Shamilan Ossen", figures: "64 (52)" },
          { name: "Milinda Welikanna", figures: "53 (41)" },
          { name: "Kavidu Anuththara", figures: "16 (6)" },
        ],
        bowlers: [
          { name: "Sudeera Heshan", figures: "4-26" },
          { name: "Sithum Athukorala", figures: "2-14" },
          { name: "Navindu Madushanka", figures: "1-59" },
        ],
      },
      {
        team: "Venture Cricket Club",
        score: "18/0",
        overs: "1.0",
        batters: [
          { name: "Kavidu Anuththara", figures: "16 (6)" },
          { name: "Dinuga Aiyya", figures: "0 (0)" },
        ],
        bowlers: [{ name: "Sithma Hansaja", figures: "0-18" }],
      },
    ],
  },
  {
    id: "royal-xi-super-xi-2026-07-05",
    date: "5 Jul 2026",
    time: "12:45 PM",
    format: "T20",
    overs: "16",
    venue: "Rajasinghe Central College Hanwella",
    tournament: "TPL T20 Cricket Tournament 2026",
    club: "Kbm Sports Club",
    title: "GROUP A Match",
    organiser: "Vinush Harshan",
    toss: "Super XI opted to bowl",
    scorer: "Vinush Harshan",
    matchId: "usps6127",
    result: "Royal XI won by 30 runs",
    outcome: "Won",
    innings: [
      {
        team: "Royal XI",
        score: "127/8",
        overs: "16.0",
        batters: [
          { name: "Shamilan Ossen", figures: "29 (15)" },
          { name: "Harshana Dilshan", figures: "27 (22)" },
          { name: "Neranjana Kaushalya", figures: "23 (21)" },
        ],
        bowlers: [
          { name: "Amodya Shehan", figures: "4-21" },
          { name: "Ashara Imesh", figures: "2-25" },
          { name: "Dhanushka Nayanajith", figures: "1-12" },
        ],
      },
      {
        team: "Super XI",
        score: "97/9",
        overs: "16.0",
        batters: [
          { name: "Vimukthi Dunusinghe", figures: "27 (26)" },
          { name: "Lakshan Madushanka", figures: "14 (13)" },
          { name: "Dhanushka Nayanajith", figures: "14 (15)" },
        ],
        bowlers: [
          { name: "Kushran Harish", figures: "3-17" },
          { name: "Akid Ossen", figures: "2-9" },
          { name: "Sithma Hansaja", figures: "2-19" },
        ],
      },
    ],
  },
  {
    id: "super-kings-boys-royal-xi-2026-07-04",
    date: "4 Jul 2026",
    time: "09:15 AM",
    format: "T20",
    overs: "12",
    venue: "Hanwella Rajasinghe School Ground",
    tournament: "TPL T20 Cricket Tournament 2026",
    club: "Kbm Sports Club",
    title: "GROUP A Match",
    organiser: "Vinush Harshan",
    toss: "Royal XI opted to bowl",
    scorer: "Vinush Harshan",
    matchId: "eszy2437",
    result: "Royal XI won by 17 runs (D/L Method)",
    outcome: "Won",
    innings: [
      {
        team: "Super Kings Boys",
        score: "115/8",
        overs: "15.0",
        batters: [
          { name: "Chathuranga Fernando", figures: "42 (26)" },
          { name: "Ruwan Mabulage", figures: "15 (9)" },
          { name: "Nilanga Fernando", figures: "13 (20)" },
        ],
        bowlers: [
          { name: "Kovidu Kaushalya", figures: "3-20" },
          { name: "Akid Ossen", figures: "2-19" },
          { name: "Sithma Hansaja", figures: "2-25" },
        ],
      },
      {
        team: "Royal XI",
        score: "106/4",
        overs: "12.0",
        batters: [
          { name: "Harshana Dilshan", figures: "30 (27)" },
          { name: "Milan Ossen", figures: "21 (16)" },
          { name: "Dilshan Indula", figures: "18* (8)" },
        ],
        bowlers: [
          { name: "Suranji Manoj", figures: "2-14" },
          { name: "Ruwan Mabulage", figures: "1-13" },
          { name: "Nilanga Fernando", figures: "1-38" },
        ],
      },
    ],
  },
  {
    id: "royal-eleven-super-king-boys-2026-06-14",
    date: "14 Jun 2026",
    time: "01:15 PM",
    format: "T20",
    overs: "20",
    venue: "Horana",
    organiser: "Sasindu Sampath",
    title: "Open Match",
    toss: "Royal Eleven opted to bat",
    scorer: "Sasindu Sampath",
    matchId: "mnuo5928",
    result: "Royal Eleven won by 69 runs",
    outcome: "Won",
    innings: [
      {
        team: "Royal Eleven",
        score: "243/4",
        overs: "20.0",
        batters: [
          { name: "Shamilan", figures: "106 (45)" },
          { name: "Akid", figures: "73 (44)" },
          { name: "Harshana", figures: "24 (17)" },
        ],
        bowlers: [
          { name: "Suranga", figures: "1-16" },
          { name: "Tharindu", figures: "1-43" },
          { name: "Pathum Dananjaya", figures: "1-47" },
        ],
      },
      {
        team: "Super King Boys",
        score: "174/9",
        overs: "20.0",
        batters: [
          { name: "Pathum Dananjaya", figures: "126* (72)" },
          { name: "Nilanga", figures: "18 (16)" },
          { name: "Anushka Pradeep", figures: "9 (6)" },
        ],
        bowlers: [
          { name: "Sakitha", figures: "3-23" },
          { name: "Sithma", figures: "2-28" },
          { name: "Chamil", figures: "1-17" },
        ],
      },
    ],
  },
  {
    id: "royal-11-golden-lions-2026-04-04",
    date: "4 Apr 2026",
    time: "10:10 AM",
    format: "One Day",
    overs: "35",
    venue: "Ranjasinghe Ground",
    organiser: "Sithma Hansaja",
    title: "Open Match",
    toss: "Golden Lions opted to bowl",
    scorer: "Sithma Hansaja",
    matchId: "luwe4407",
    result: "Royal 11 won by 17 runs",
    outcome: "Won",
    innings: [
      {
        team: "Royal 11",
        score: "137/10",
        overs: "26.1",
        batters: [
          { name: "Dilshan", figures: "71 (66)" },
          { name: "Muditha", figures: "29 (23)" },
          { name: "Akid Ossen", figures: "7 (14)" },
        ],
        bowlers: [
          { name: "Tharusha", figures: "3-26" },
          { name: "Lanka", figures: "3-28" },
          { name: "Chathuranga", figures: "2-23" },
        ],
      },
      {
        team: "Golden Lions",
        score: "120/10",
        overs: "30.0",
        batters: [
          { name: "Chathuranga", figures: "32 (22)" },
          { name: "Lanka", figures: "24 (46)" },
          { name: "Shantha", figures: "13 (22)" },
        ],
        bowlers: [
          { name: "Kovida", figures: "3-10" },
          { name: "Harish", figures: "3-35" },
          { name: "Sithma", figures: "2-22" },
        ],
      },
    ],
  },
  {
    id: "royal-eleven-mcc-club-2026-03-14",
    date: "14 Mar 2026",
    time: "10:13 AM",
    format: "Club Cricket",
    overs: "30",
    organiser: "Shamilaan",
    title: "Open Match",
    toss: "MCC Club opted to bowl",
    scorer: "Shamilaan",
    matchId: "heny5012",
    result: "Royal Eleven won by 19 runs",
    outcome: "Won",
    innings: [
      {
        team: "Royal Eleven",
        score: "197/10",
        overs: "29.1",
        batters: [
          { name: "Neranjana Kaushalya", figures: "87 (63)" },
          { name: "Harshana Dilshan", figures: "27 (16)" },
          { name: "Milan Ossen", figures: "18 (21)" },
        ],
        bowlers: [
          { name: "Hasitha", figures: "3-14" },
          { name: "Sanjeewa", figures: "2-35" },
          { name: "Nethula", figures: "2-42" },
        ],
      },
      {
        team: "MCC Club",
        score: "178/10",
        overs: "27.3",
        batters: [
          { name: "Sadew", figures: "51 (34)" },
          { name: "Isuru", figures: "50 (39)" },
          { name: "Jayakodi", figures: "43 (41)" },
        ],
        bowlers: [
          { name: "Shamilan Ossen", figures: "3-29" },
          { name: "Kovida Kaushalya", figures: "3-32" },
          { name: "Sithma Hansaja", figures: "2-25" },
        ],
      },
    ],
  },
];
