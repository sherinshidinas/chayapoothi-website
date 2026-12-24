import { business } from '../data/business';
import { events } from '../data/events';
import type { StallEvent } from '../data/types';

const MONTH_FMT = new Intl.DateTimeFormat('en-GB', { month: 'long', timeZone: 'UTC' });

function parts(iso: string) {
  const d = new Date(iso + 'T00:00:00Z');
  return { day: d.getUTCDate(), month: MONTH_FMT.format(d), year: d.getUTCFullYear() };
}

/** "20 December 2026", "1 to 3 December 2026", "30 November to 2 December 2026". */
export function formatEventDates(e: Pick<StallEvent, 'startDate' | 'endDate'>): string {
  const a = parts(e.startDate);
  if (!e.endDate || e.endDate === e.startDate) return `${a.day} ${a.month} ${a.year}`;
  const b = parts(e.endDate);
  if (a.year !== b.year) return `${a.day} ${a.month} ${a.year} to ${b.day} ${b.month} ${b.year}`;
  if (a.month !== b.month) return `${a.day} ${a.month} to ${b.day} ${b.month} ${b.year}`;
  return `${a.day} to ${b.day} ${b.month} ${b.year}`;
}

/** Dates as they may be shown: null when unconfirmed dates are switched off. */
export function visibleDates(e: StallEvent): { text: string; sample: boolean } | null {
  if (e.datesConfirmed) return { text: formatEventDates(e), sample: false };
  if (business.showSampleDates) return { text: formatEventDates(e), sample: true };
  return null;
}

/** Today in Kochi, as "YYYY-MM-DD". */
export function todayInKochi(now = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(now);
}

/**
 * Past or upcoming. Confirmed dates decide on their own; unconfirmed
 * events keep the status written in events.ts.
 */
export function eventStatus(e: StallEvent, today = todayInKochi()): 'upcoming' | 'past' {
  if (e.datesConfirmed) return (e.endDate ?? e.startDate) < today ? 'past' : 'upcoming';
  return e.status;
}

export function placeText(e: StallEvent): string {
  return [e.venue, e.city].filter(Boolean).join(', ');
}

export function getEvents(today = todayInKochi()) {
  const upcoming = events
    .filter((e) => eventStatus(e, today) === 'upcoming')
    .sort((a, b) => a.startDate.localeCompare(b.startDate));
  const past = events
    .filter((e) => eventStatus(e, today) === 'past')
    .sort((a, b) => b.startDate.localeCompare(a.startDate));
  return { upcoming, past, next: upcoming[0] ?? null };
}

/** What the order form needs to offer "Collect at the stall". */
export interface StallOption {
  slug: string;
  name: string;
  dates: string;
  place: string;
  startDate: string;
  endDate: string;
}

export function stallOptions(today = todayInKochi()): StallOption[] {
  return getEvents(today)
    .upcoming.filter((e) => e.preOrders && e.stallCollection)
    .map((e) => ({
      slug: e.slug,
      name: e.name,
      dates: visibleDates(e)?.text ?? 'dates to be confirmed',
      place: placeText(e),
      startDate: e.startDate,
      endDate: e.endDate ?? e.startDate,
    }));
}
