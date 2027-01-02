import { publishedEvents, type Event } from "../../data/events";
import { getArtistSlug } from "../../utils/artists";
import { getGenreSlug, getPageableGenres } from "../../utils/genres";
import { getPrefectureSlug } from "../../utils/prefectures";
import { getVenueSlug } from "../../utils/venues";
import { sortEventsByDate } from "../../utils/events";
import { getInternationalTrialYear } from "../international/internationalYear";
import { formatGigDate, formatRegion } from "./gigs";

type Listing = { kind: "listing"; title: string; events: Event[] };
type CatalogPage = Listing | { kind: "event"; title: string; event: Event } |
  { kind: "about" | "contact"; title: string };

const monthFormat = new Intl.DateTimeFormat("en", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export const englishCatalog = new Map<string, CatalogPage>([
  ["/about", { kind: "about", title: "About Metals Calendar" }],
  ["/contact", { kind: "contact", title: "Contact Metals Calendar" }],
]);

function addToListing(path: string, title: string, event: Event) {
  let page = englishCatalog.get(path);
  if (!page) {
    page = { kind: "listing", title, events: [] };
    englishCatalog.set(path, page);
  }
  if (page.kind === "listing" && page.events.at(-1) !== event) {
    page.events.push(event);
  }
}

const supportedGenres = new Set(getPageableGenres(publishedEvents).map(({ slug }) => slug));
const tourYear = getInternationalTrialYear();

for (const event of sortEventsByDate(publishedEvents)) {
  englishCatalog.set(`/events/${event.id}`, {
    kind: "event",
    title: event.tourName || event.artists.join(" / "),
    event,
  });

  const region = getPrefectureSlug(event.prefecture);
  addToListing(`/prefectures/${region}`, `Metal shows in ${formatRegion(event.prefecture)}`, event);
  addToListing(`/venues/${getVenueSlug(event.prefecture, event.venue)}`, `Metal shows at ${event.venue}`, event);
  addToListing(`/dates/${event.date}`, `Metal shows on ${formatGigDate(event.date)}`, event);
  const month = event.date.slice(0, 7);
  addToListing(`/months/${month}`, `Metal shows in Japan · ${monthFormat.format(new Date(`${month}-01`))}`, event);

  for (const artist of event.artists) {
    const slug = getArtistSlug(artist);
    if (slug) addToListing(`/artists/${slug}`, `${artist} shows in Japan`, event);
  }

  for (const genre of event.genres) {
    const slug = getGenreSlug(genre);
    if (supportedGenres.has(slug)) addToListing(`/genres/${slug}`, `${genre} shows in Japan`, event);
  }

  if (event.isInternational) {
    addToListing("/international", "International metal tours in Japan", event);
    if (tourYear && event.date.startsWith(tourYear)) {
      addToListing(`/international/${tourYear}`, `International metal tours in Japan · ${tourYear}`, event);
    }
  }
}

export function catalogUrl(path: string) {
  return path.split("/").map(encodeURIComponent).join("/");
}
