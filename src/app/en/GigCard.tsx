"use client";

import Link from "next/link";
import type { Event } from "../../data/events";
import { formatTicketProvider, getOfficialEventLink, getTicketLinks } from "../../utils/eventLinks";
import { TrackedExternalLink } from "../TrackedExternalLink";
import { formatGigDate, formatRegion } from "./gigs";
import siteStyles from "../page.module.css";
import styles from "./GigCard.module.css";

const statusLabels = { scheduled: "Scheduled", cancelled: "Cancelled", postponed: "Postponed" };
const ticketStatuses = {
  on_sale: "On sale",
  presale: "Presale",
  sold_out: "Sold out",
  not_started: "Not on sale yet",
  unknown: "",
};

export function GigCard({ event, detail = false }: { event: Event; detail?: boolean }) {
  const official = getOfficialEventLink(event);
  const tickets = getTicketLinks(event);
  return (
    <article className={`${siteStyles.eventCard} ${styles.card}`}>
      <div className={styles.date}>
        <time dateTime={event.date}>{formatGigDate(event.date)}</time>
        {event.endDate && event.endDate !== event.date && (
          <> – <time dateTime={event.endDate}>{formatGigDate(event.endDate)}</time></>
        )}
        {(detail || event.status !== "scheduled") && <p>{statusLabels[event.status]}</p>}
      </div>
      <div className={styles.body}>
        {!detail && <h3 className={siteStyles.artist}>{event.tourName || event.artists.join(" / ")}</h3>}
        <p>{event.artists.join(" / ")}</p>
        <p>{formatRegion(event.prefecture)} · {event.venue}</p>
        {detail && event.genres.length > 0 && <p>{event.genres.join(" / ")}</p>}
      </div>
      <div className={styles.links}>
        {!detail && (
          <Link className={siteStyles.secondaryLink} href={`/en/events/${encodeURIComponent(event.id)}`} prefetch={false} onClick={() => {
            window.gtag?.("event", "english_gig_detail_click", { event_id: event.id });
          }}>Event details</Link>
        )}
        {official && <TrackedExternalLink className={siteStyles.secondaryLink} event={event} href={official} linkType="official" sourceSurface="english_gig_search">Official info</TrackedExternalLink>}
        {tickets.map((ticket) => (
          <TrackedExternalLink className={siteStyles.primaryLink} key={ticket.url} event={event} href={ticket.url} linkType="ticket"
            ticketProvider={ticket.provider} sourceSurface="english_gig_search">
            {tickets.length === 1 ? "Tickets" : `Tickets (${formatTicketProvider(ticket.provider)})`}
            {detail && ticket.saleStatus && ticketStatuses[ticket.saleStatus]
              ? ` · ${ticketStatuses[ticket.saleStatus]}` : ""}
          </TrackedExternalLink>
        ))}
      </div>
      {detail && !tickets.length && <p>Check the official event announcement for ticket information.</p>}
    </article>
  );
}
