import { publishedEvents } from "../../data/events";
import { isInternationalEvent } from "../../utils/eventCollections";
import { sortEventsByDate } from "../../utils/events";

const trialYear = "2027";

export function getInternationalYearEvents(year: string) {
  return sortEventsByDate(
    publishedEvents.filter(
      (event) => event.date.startsWith(`${year}-`) && isInternationalEvent(event),
    ),
  );
}

export function getInternationalTrialYear() {
  const events = getInternationalYearEvents(trialYear).filter(
    (event) => event.status === "scheduled",
  );
  const months = new Set(events.map((event) => event.date.slice(0, 7)));
  return events.length >= 10 && months.size >= 3 ? trialYear : undefined;
}
