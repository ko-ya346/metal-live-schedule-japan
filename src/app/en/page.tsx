import type { Metadata } from "next";
import Link from "next/link";
import { publishedEvents } from "../../data/events";
import { getPrefectures } from "../../utils/prefectures";
import { sortEventsByDate } from "../../utils/events";
import { SiteAnalytics } from "../Analytics";
import { GigSearch } from "./GigSearch";
import { formatRegion, gigCities, todayInJapan } from "./gigs";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Metal Shows in Tokyo & Osaka",
  description: "Find metal, hardcore and heavy rock shows during your trip to Japan. Browse Tokyo and Osaka by date, from local bands to touring acts.",
  alternates: { canonical: "/en" },
  openGraph: {
    title: "Metal Shows in Tokyo & Osaka | Metals Calendar",
    description: "Find local and touring metal bands in Tokyo and Osaka during your trip to Japan.",
    url: "/en",
    locale: "en_US",
  },
};

export default function EnglishPage() {
  const buildDate = todayInJapan();
  const events = sortEventsByDate(publishedEvents.filter(
    (event) => Object.hasOwn(gigCities, event.prefecture) &&
      event.status === "scheduled" &&
      (event.endDate || event.date) >= buildDate,
  ));

  const regions = getPrefectures(publishedEvents);

  return (
    <main lang="en" className={styles.page}>
      <nav className={styles.nav} aria-label="Page navigation">
        <Link className={styles.brand} href="/en">Metals Calendar</Link>
        <div className={styles.links}>
          <Link href="/en/international">Japan tours</Link>
          <Link href="/en/about">About</Link>
          <Link href="/en/contact">Contact</Link>
          <Link href="/" lang="ja">日本語</Link>
        </div>
      </nav>
      <header className={styles.hero}>
        <h1>Metal shows in<br />Tokyo &amp; Osaka</h1>
        <p>Find local bands and touring acts during your trip to Japan.</p>
      </header>
      <GigSearch events={events} buildDate={buildDate}>
        <details className={styles.guide}>
          <summary>Browse all prefectures</summary>
          <div className={styles.regionLinks}>
            {regions.map(({ slug, name }) => (
              <Link key={slug} href={`/en/prefectures/${slug}`} prefetch={false}>{formatRegion(name)}</Link>
            ))}
          </div>
        </details>
      </GigSearch>
      <SiteAnalytics />
    </main>
  );
}
