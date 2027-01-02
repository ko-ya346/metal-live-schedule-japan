import type { Event } from "../../data/events";

export const gigCities: Record<string, string> = {
  東京都: "Tokyo",
  大阪府: "Osaka",
};

const japanDate = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Asia/Tokyo",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function todayInJapan() {
  return japanDate.format(new Date());
}

export function filterGigs(
  events: Event[],
  { city, from, to }: { city: string; from: string; to: string },
  today: string,
) {
  const firstDay = from > today ? from : today;
  return events.filter((event) =>
    (event.endDate || event.date) >= firstDay &&
    (!to || event.date <= to) &&
    (!city || event.prefecture === city),
  );
}
