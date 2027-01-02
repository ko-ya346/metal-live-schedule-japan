import type { MetadataRoute } from "next";
import { publishedEvents, type Event } from "../data/events";
import {
  getArtists,
  getEventsByArtistSlug,
} from "../utils/artists";
import {
  getEventsByPrefectureSlug,
  getPrefectures,
} from "../utils/prefectures";
import { getEventsByGenreSlug, getPageableGenres } from "../utils/genres";
import { getEventMonths, getEventsByMonthKey } from "../utils/months";
import { getEventsByVenueSlug, getVenues } from "../utils/venues";
import { getInternationalTrialYear, getInternationalYearEvents } from "./international/internationalYear";
import { siteUrl } from "./site";
import { catalogUrl, englishCatalog } from "./en/catalog";

function getEventModifiedDate(event: Event) {
  return event.updatedAt ?? event.publishedAt;
}

function getLatestEventModifiedDate(events: Event[]) {
  return events
    .map(getEventModifiedDate)
    .filter((date): date is string => Boolean(date))
    .sort((a, b) => b.localeCompare(a))[0];
}

export default function sitemap(): MetadataRoute.Sitemap {
  const latestEventModifiedDate = getLatestEventModifiedDate(publishedEvents);

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified: latestEventModifiedDate,
    },
    {
      url: `${siteUrl}/en`,
      lastModified: latestEventModifiedDate,
    },
    {
      url: `${siteUrl}/about`,
    },
    {
      url: `${siteUrl}/international`,
      lastModified: latestEventModifiedDate,
    },
    {
      url: `${siteUrl}/contact`,
    },
  ];

  const trialYear = getInternationalTrialYear();
  if (trialYear) {
    staticPages.push({
      url: `${siteUrl}/international/${trialYear}`,
      lastModified: getLatestEventModifiedDate(getInternationalYearEvents(trialYear)),
    });
  }

  const eventPages: MetadataRoute.Sitemap = publishedEvents.map((event) => {
    const lastModified = getEventModifiedDate(event);

    return {
      url: `${siteUrl}/events/${event.id}`,
      ...(lastModified ? { lastModified } : {}),
    };
  });

  const artistPages: MetadataRoute.Sitemap = getArtists(publishedEvents).map(
    (artist) => {
      const artistEvents = getEventsByArtistSlug(publishedEvents, artist.slug);
      const lastModified = getLatestEventModifiedDate(artistEvents);

      return {
        url: `${siteUrl}/artists/${encodeURIComponent(artist.slug)}`,
        ...(lastModified ? { lastModified } : {}),
      };
    },
  );

  const prefecturePages: MetadataRoute.Sitemap = getPrefectures(
    publishedEvents,
  ).map((prefecture) => {
    const prefectureEvents = getEventsByPrefectureSlug(
      publishedEvents,
      prefecture.slug,
    );
    const lastModified = getLatestEventModifiedDate(prefectureEvents);

    return {
      url: `${siteUrl}/prefectures/${prefecture.slug}`,
      ...(lastModified ? { lastModified } : {}),
    };
  });

  const genrePages: MetadataRoute.Sitemap = getPageableGenres(
    publishedEvents,
  ).map((genre) => {
    const genreEvents = getEventsByGenreSlug(publishedEvents, genre.slug);
    const lastModified = getLatestEventModifiedDate(genreEvents);

    return {
      url: `${siteUrl}/genres/${encodeURIComponent(genre.slug)}`,
      ...(lastModified ? { lastModified } : {}),
    };
  });

  const monthPages: MetadataRoute.Sitemap = getEventMonths(publishedEvents).map(
    (month) => {
      const monthEvents = getEventsByMonthKey(publishedEvents, month.key);
      const lastModified = getLatestEventModifiedDate(monthEvents);

      return {
        url: `${siteUrl}/months/${month.key}`,
        ...(lastModified ? { lastModified } : {}),
      };
    },
  );

  const datePages: MetadataRoute.Sitemap = Array.from(
    new Set(publishedEvents.map((event) => event.date)),
  ).map((date) => {
    const dateEvents = publishedEvents.filter((event) => event.date === date);
    const lastModified = getLatestEventModifiedDate(dateEvents);

    return {
      url: `${siteUrl}/dates/${date}`,
      ...(lastModified ? { lastModified } : {}),
    };
  });

  const venuePages: MetadataRoute.Sitemap = getVenues(publishedEvents).map(
    (venue) => {
      const venueEvents = getEventsByVenueSlug(publishedEvents, venue.slug);
      const lastModified = getLatestEventModifiedDate(venueEvents);

      return {
        url: `${siteUrl}/venues/${encodeURIComponent(venue.slug)}`,
        ...(lastModified ? { lastModified } : {}),
      };
    },
  );

  const pages = [
    ...staticPages,
    ...eventPages,
    ...artistPages,
    ...prefecturePages,
    ...genrePages,
    ...monthPages,
    ...datePages,
    ...venuePages,
  ];

  const englishPages: MetadataRoute.Sitemap = [];
  for (const page of pages) {
    const path = decodeURI(new URL(page.url).pathname);
    if (!englishCatalog.has(path)) continue;

    const englishUrl = `${siteUrl}/en${catalogUrl(path)}`;
    const alternates = { languages: { ja: page.url, en: englishUrl } };
    page.alternates = alternates;
    englishPages.push({ ...page, url: englishUrl });
  }

  return [...pages, ...englishPages];
}
