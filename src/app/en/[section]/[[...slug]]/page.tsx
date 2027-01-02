import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { xProfileUrl } from "../../../../utils/contact";
import { getArtistSlug } from "../../../../utils/artists";
import { getPrefectureSlug } from "../../../../utils/prefectures";
import { getVenueSlug } from "../../../../utils/venues";
import { SiteAnalytics } from "../../../Analytics";
import { catalogUrl, englishCatalog } from "../../catalog";
import { GigCard } from "../../GigCard";
import { formatGigDate, formatRegion, todayInJapan } from "../../gigs";
import siteStyles from "../../../page.module.css";
import styles from "../../page.module.css";

type Route = { section: string; slug?: string[] };
type Props = { params: Promise<Route> };

export const dynamicParams = false;

export function generateStaticParams(): Route[] {
  return [...englishCatalog.keys()].map((path) => {
    const [, section, ...slug] = path.split("/");
    return { section, slug };
  });
}

function getPage({ section, slug = [] }: Route) {
  const key = `/${[section, ...slug].join("/")}`;
  const page = englishCatalog.get(key);
  if (!page) notFound();
  return { page, japaneseUrl: catalogUrl(key) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { page, japaneseUrl } = getPage(await params);
  const canonical = `/en${japaneseUrl}`;
  const description = page.kind === "event"
    ? `${page.title} on ${formatGigDate(page.event.date)} at ${page.event.venue} in ${formatRegion(page.event.prefecture)}. Show details and official ticket links.`
    : page.kind === "listing" ? `Find dates, venues and official ticket links for ${page.title}.`
    : page.kind === "about" ? "About our independent calendar for metal and heavy music in Japan."
    : "Send a show listing, correction or feedback to Metals Calendar.";
  return {
    title: page.title,
    description,
    alternates: { canonical },
    openGraph: { title: page.title, description, url: canonical, locale: "en_US" },
    twitter: { title: page.title, description },
  };
}

export default async function EnglishCatalogPage({ params }: Props) {
  const { page, japaneseUrl } = getPage(await params);
  const today = todayInJapan();
  const upcoming = page.kind === "listing" ? page.events.filter((event) => (event.endDate || event.date) >= today) : [];
  const past = page.kind === "listing" ? page.events.filter((event) => (event.endDate || event.date) < today).reverse() : [];

  return (
    <main lang="en" className={`${siteStyles.page} ${styles.page}`}>
      <header className={`${siteStyles.header} ${siteStyles.subpageHeader} ${styles.header}`}>
        <h1>{page.title}</h1>
        <nav className={styles.links} aria-label="Page navigation">
          <Link href="/en">Find shows</Link>
          <Link href={japaneseUrl} lang="ja">日本語</Link>
        </nav>
      </header>
      {page.kind === "event" && (
        <>
          <GigCard event={page.event} detail />
          <p>Check the official listing for any changes before traveling.</p>
          <nav className={styles.links} aria-label="More shows">
            <Link href={`/en/prefectures/${getPrefectureSlug(page.event.prefecture)}`}>More shows in {formatRegion(page.event.prefecture)}</Link>
            <Link href={`/en${catalogUrl(`/venues/${getVenueSlug(page.event.prefecture, page.event.venue)}`)}`}>More at this venue</Link>
            {[...new Set(page.event.artists)].filter(getArtistSlug).map((artist) => (
              <Link key={artist} href={`/en${catalogUrl(`/artists/${getArtistSlug(artist)}`)}`}>{artist}</Link>
            ))}
          </nav>
        </>
      )}
      {page.kind === "listing" && (
        <>
          <h2 className={siteStyles.dateHeading}>Upcoming shows</h2>
          {upcoming.length ? <ul className={styles.gigs}>{upcoming.map((event) => <li key={event.id}><GigCard event={event} /></li>)}</ul>
            : <p>No upcoming shows listed.</p>}
          {past.length > 0 && (
            <details className={styles.guide}>
              <summary>Past shows ({past.length})</summary>
              <ul className={styles.gigs}>{past.map((event) => <li key={event.id}><GigCard event={event} /></li>)}</ul>
            </details>
          )}
        </>
      )}
      {page.kind === "about" && <p>Metals Calendar is an independent guide to metal, hardcore and heavy rock shows in Japan. Listings cover local bands and touring acts. Check the organizer’s official information before traveling.</p>}
      {page.kind === "contact" && <p><a href={xProfileUrl}>Contact us on X</a> to report a missing show, send a correction or share feedback.</p>}
      <SiteAnalytics />
    </main>
  );
}
