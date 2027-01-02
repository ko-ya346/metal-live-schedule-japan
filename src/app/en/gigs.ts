import type { Event } from "../../data/events";
import { getPrefectureSlug } from "../../utils/prefectures";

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

const gigDateFormat = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
  timeZone: "UTC",
});

export function formatGigDate(date: string) {
  return gigDateFormat.format(new Date(date));
}

export function formatRegion(prefecture: string) {
  const slug = getPrefectureSlug(prefecture);
  return /^[a-z]+$/.test(slug) ? slug[0].toUpperCase() + slug.slice(1) : prefecture;
}
