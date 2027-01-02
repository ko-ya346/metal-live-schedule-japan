"use client";

import { useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import type { Event } from "../../data/events";
import { filterGigs, gigCities, todayInJapan } from "./gigs";
import { GigCard } from "./GigCard";
import siteStyles from "../page.module.css";
import styles from "./page.module.css";

const initialFilters = { city: "", from: "", to: "" };
const subscribeToDate = () => () => {};

export function GigSearch({ events, buildDate, children }: {
  events: Event[];
  buildDate: string;
  children: ReactNode;
}) {
  const today = useSyncExternalStore(subscribeToDate, todayInJapan, () => buildDate);
  const [draft, setDraft] = useState(initialFilters);
  const [filters, setFilters] = useState(initialFilters);
  const matching = filterGigs(events, filters, today);

  function applyFilters(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFilters(draft);
    window.gtag?.("event", "english_gig_search", {
      city: gigCities[draft.city] ?? "all",
      has_date_filter: Boolean(draft.from || draft.to),
    });
  }

  return (
    <>
      <form aria-label="Search shows by city and date" className={styles.filters} onSubmit={applyFilters}>
        <label>City
          <select value={draft.city} onChange={(event) => setDraft({ ...draft, city: event.target.value })}>
            <option value="">Tokyo &amp; Osaka</option>
            {Object.entries(gigCities).map(([key, city]) => <option key={key} value={key}>{city}</option>)}
          </select>
        </label>
        <label>From date
          <input type="date" value={draft.from} max={draft.to || undefined}
            onChange={(event) => setDraft({ ...draft, from: event.target.value })} />
        </label>
        <label>Through date
          <input type="date" value={draft.to} min={draft.from || undefined}
            onChange={(event) => setDraft({ ...draft, to: event.target.value })} />
        </label>
        <button className={siteStyles.primaryLink} type="submit">Find shows</button>
      </form>
      <div className={styles.searchHelp}>
        {children}
        <details className={styles.guide}>
          <summary>Reading Japanese ticket pages</summary>
          <dl>
            <dt lang="ja">前売</dt><dd>Advance tickets</dd>
            <dt lang="ja">当日券</dt><dd>Door tickets, when offered by the organizer</dd>
            <dt lang="ja">別途ドリンク代</dt><dd>A separate drink charge at the venue</dd>
          </dl>
          <p>Check the official listing before traveling. Purchase requirements and ticket availability vary by show.</p>
        </details>
      </div>
      <div className={styles.resultsHeader}>
        <h2 className={siteStyles.sectionTitle}>Upcoming shows</h2>
        <p role="status">{matching.length} {matching.length === 1 ? "show" : "shows"} · Japan time</p>
      </div>
      {matching.length === 0 && <p className={styles.empty}>No shows listed for these dates. Try a wider date range or both cities.</p>}
      <ul className={styles.gigs}>
        {matching.map((event) => <li key={event.id}><GigCard event={event} /></li>)}
      </ul>
    </>
  );
}
