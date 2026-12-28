export interface UpcomingMatch {
  id: string;
  number: string;
  opponent: string;
  opponentShortName: string;
  dateTime: string;
  venue: string;
  format: string;
  status: "Upcoming";
}

export const upcomingMatches: UpcomingMatch[] = [
  {
    id: "royal-vs-skb",
    number: "Match 20",
    opponent: "SKB",
    opponentShortName: "SKB",
    dateTime: "2027-01-10T08:30:00+05:30",
    venue: "Royal Cricket Ground",
    format: "T20",
    status: "Upcoming",
  },
];

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "Asia/Colombo",
});

const timeFormatter = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
  timeZone: "Asia/Colombo",
});

export function formatMatchDate(dateTime: string) {
  return dateFormatter.format(new Date(dateTime));
}

export function formatMatchTime(dateTime: string) {
  return timeFormatter.format(new Date(dateTime));
}
