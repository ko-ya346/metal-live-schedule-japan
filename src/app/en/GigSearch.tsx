"use client";

import Link from "next/link";
import { useState, useSyncExternalStore, type FormEvent } from "react";
import type { Event } from "../../data/events";
import { formatTicketProvider, getOfficialEventLink, getTicketLinks } from "../../utils/eventLinks";
import { TrackedExternalLink } from "../TrackedExternalLink";
import { filterGigs, gigCities, todayInJapan } from "./gigs";
import styles from "./page.module.css";

const formatDate = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
  timeZone: "UTC",
});

const initialFilters = { city: "", from: "", to: "" };
const subscribeToDate = () => () => {};

export function GigSearch({ events, buildDate }: { events: Event[]; buildDate: string }) {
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
      <form className={styles.filters} onSubmit={applyFilters}>
        <label>City
          <select value={draft.city} onChange={(event) => setDraft({ ...draft, city: event.target.value })}>
            <option value="">Tokyo &amp; Osaka</option>
            {Object.entries(gigCities).map(([key, city]) => <option key={key} value={key}>{city}</option>)}
          </select>
        </label>
        <label>From
          <input type="date" value={draft.from} max={draft.to || undefined}
            onChange={(event) => setDraft({ ...draft, from: event.target.value })} />
        </label>
        <label>Through
          <input type="date" value={draft.to} min={draft.from || undefined}
            onChange={(event) => setDraft({ ...draft, to: event.target.value })} />
        </label>
        <button type="submit">Find shows</button>
      </form>
      <details className={styles.guide}>
        <summary>Reading Japanese ticket pages</summary>
        <dl>
          <dt lang="ja">前売</dt><dd>Advance tickets</dd>
          <dt lang="ja">当日券</dt><dd>Door tickets, when offered by the organizer</dd>
          <dt lang="ja">別途ドリンク代</dt><dd>A separate drink charge at the venue</dd>
        </dl>
        <p>Check the official listing before traveling. Purchase requirements and ticket availability vary by show.</p>
      </details>
      <h2 aria-live="polite">{matching.length} upcoming {matching.length === 1 ? "show" : "shows"}</h2>
      {matching.length === 0 && <p>No shows listed for these dates. Try a wider date range or both cities.</p>}
      <ul className={styles.gigs}>
        {matching.map((event) => {
          const official = getOfficialEventLink(event);
          const tickets = getTicketLinks(event);
          return (
            <li key={event.id}>
              <time dateTime={event.date}>{formatDate.format(new Date(event.date))}</time>
              {event.endDate && event.endDate !== event.date && (
                <> – <time dateTime={event.endDate}>{formatDate.format(new Date(event.endDate))}</time></>
              )}
              <h3>{event.tourName}</h3>
              <p>{event.artists.join(" / ")}</p>
              <p>{gigCities[event.prefecture]} · {event.venue}</p>
              <div className={styles.links}>
                <Link href={`/events/${event.id}`} prefetch={false} onClick={() => {
                  window.gtag?.("event", "english_gig_detail_click", { event_id: event.id });
                }}>Details (Japanese)</Link>
                {official && <TrackedExternalLink event={event} href={official} linkType="official" sourceSurface="english_gig_search">Official info</TrackedExternalLink>}
                {tickets.map((ticket) => (
                  <TrackedExternalLink key={ticket.url} event={event} href={ticket.url} linkType="ticket"
                    ticketProvider={ticket.provider} sourceSurface="english_gig_search">
                    {tickets.length === 1 ? "Tickets" : `Tickets (${formatTicketProvider(ticket.provider)})`}
                  </TrackedExternalLink>
                ))}
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
