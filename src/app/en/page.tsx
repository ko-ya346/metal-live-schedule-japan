import type { Metadata } from "next";
import Link from "next/link";
import { publishedEvents } from "../../data/events";
import { sortEventsByDate } from "../../utils/events";
import { SiteAnalytics } from "../Analytics";
import { GigSearch } from "./GigSearch";
import { gigCities, todayInJapan } from "./gigs";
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

  return (
    <main lang="en" className={styles.page}>
      <Link href="/" lang="ja">日本語ホーム</Link>
      <h1>Metal shows in Tokyo &amp; Osaka</h1>
      <p>Find local bands and touring acts during your trip to Japan. All dates are in Japan time.</p>
      <GigSearch events={events} buildDate={buildDate} />
      <SiteAnalytics />
    </main>
  );
}
