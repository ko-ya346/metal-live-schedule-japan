import type { Event } from "./events";

type VerifiedEventDetails = Pick<Event, "date" | "prefecture" | "venue"> & {
  doorsAt?: string;
  startsAt?: string;
  locality?: string;
  streetAddress?: string;
  scheduleSourceUrl?: string;
  addressSourceUrl?: string;
};

// Supplement individually checked public events. Match the current schedule and
// venue so a subsequent correction cannot carry over outdated details.
const detailsByEventId: Partial<Record<string, VerifiedEventDetails>> = {
  "disturbed-the-sickness-2027-yokohama": {
    date: "2027-05-19",
    prefecture: "神奈川県",
    venue: "ぴあアリーナMM",
    doorsAt: "18:00",
    startsAt: "19:00",
    locality: "横浜市西区",
    streetAddress: "みなとみらい3-2-2",
    scheduleSourceUrl: "https://pia-arena-mm.jp/event/7401.html",
    addressSourceUrl: "https://pia-arena-mm.jp/access/index.html?s=06",
  },
};

export function getVerifiedEventDetails(event: Event) {
  const details = detailsByEventId[event.id];
  if (
    details?.date === event.date &&
    details.prefecture === event.prefecture &&
    details.venue === event.venue &&
    event.status === "scheduled"
  ) {
    return details;
  }

  return undefined;
}
