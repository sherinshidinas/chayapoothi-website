/**
 * Builds the WhatsApp messages. Pure functions, no prices or totals, ever.
 */

import { business } from '../data/business';

/** From src/data/business.ts, the one place the number is kept. */
export const WHATSAPP_NUMBER = business.whatsapp.number;

export function waLink(text: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

/* ------------------------------------------------------------------ order */

export interface OrderLine {
  qty: number;
  name: string;
}

export type HowOption = 'stall' | 'collect' | 'delivery';

export interface OrderDetails {
  date: string; // "YYYY-MM-DD"
  time: string; // "HH:MM"
  how: HowOption;
  name: string;
  phone: string;
  note: string;
  /** Free text from "Something not on our menu?" on the order page. */
  extra: string;
}

export interface StallChoice {
  name: string;
  dates: string;
}

export function formatDay(iso: string): string {
  if (!iso) return '';
  const d = new Date(iso + 'T00:00:00');
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
}

export function formatTime(hhmm: string): string {
  if (!hhmm) return '';
  const [h = '0', m = '00'] = hhmm.split(':');
  const hour = Number(h);
  if (Number.isNaN(hour)) return hhmm;
  return `${hour % 12 || 12}:${m} ${hour < 12 ? 'am' : 'pm'}`;
}

export function howText(how: HowOption, stall: StallChoice | null): string {
  if (how === 'stall') return stall ? `Collect at the stall, ${stall.name}, ${stall.dates}` : 'Collect at the stall';
  if (how === 'delivery') return 'Delivery';
  return 'Collection';
}

export type OrderErrors = Partial<Record<'date' | 'time' | 'name' | 'phone' | 'items', string>>;

export function phoneDigits(phone: string) {
  return phone.replace(/\D/g, '');
}

export function validateOrder(
  d: Pick<OrderDetails, 'date' | 'time' | 'name' | 'phone'>,
  opts: { hasItems: boolean; minDate?: string | null },
): OrderErrors {
  const e: OrderErrors = {};
  if (!opts.hasItems) e.items = 'Add at least one snack';
  if (!d.date) e.date = 'Choose a date';
  else if (opts.minDate && d.date < opts.minDate) e.date = 'Choose a later date';
  if (!d.time) e.time = 'Choose a time';
  if (!d.name.trim()) e.name = 'Enter your name';
  if (phoneDigits(d.phone).length < 10) e.phone = 'Enter a number with at least 10 digits';
  return e;
}

/** First line of every order message; it says the order came through the website. */
export const ORDER_GREETING = 'Hello Chayapoothi, I’m ordering through your website. I would like to order:';

/** Lines of the order message. Empty fields show as [date], [name] etc. in the preview. */
export function orderMessage(
  lines: OrderLine[],
  requests: OrderLine[],
  d: OrderDetails,
  stall: StallChoice | null,
): string {
  const also = [
    ...requests.map((r) => `Also: ${r.qty} ${r.name}`),
    ...(d.extra.trim() ? [`Also: ${d.extra.trim()}`] : []),
  ];
  return [
    ORDER_GREETING,
    '',
    ...lines.map((l) => `${l.qty} ${l.name}`),
    ...also,
    '',
    `Date: ${formatDay(d.date) || '[date]'}`,
    `Time: ${formatTime(d.time) || '[time]'}`,
    `How: ${howText(d.how, stall)}`,
    `Name: ${d.name.trim() || '[name]'}`,
    `Phone: ${d.phone.trim() || '[phone]'}`,
    ...(d.note.trim() ? [`Note: ${d.note.trim()}`] : []),
    '',
    'Please confirm my order.',
  ].join('\n');
}

/* ---------------------------------------------------------------- enquiry */

export interface Enquiry {
  org: string;
  type: string;
  eventName: string;
  place: string;
  date: string;
  audience: string;
  needs: string;
}

export type EnquiryErrors = Partial<Record<'org' | 'eventName' | 'place' | 'date', string>>;

export function validateEnquiry(q: Enquiry): EnquiryErrors {
  const e: EnquiryErrors = {};
  const say = {
    org: 'Tell us who is organising the event',
    eventName: 'Add the name of the event',
    place: 'Add the venue and city',
    date: 'Add a date, or write “to be decided”',
  } as const;
  (['org', 'eventName', 'place', 'date'] as const).forEach((k) => {
    if (!q[k].trim()) e[k] = say[k];
  });
  return e;
}

const cap = (s: string) => (s ? s[0]!.toUpperCase() + s.slice(1) : s);

export function enquiryMessage(q: Enquiry): string {
  return [
    'Event enquiry',
    '',
    `Organiser: ${q.org.trim() || '[organiser]'}`,
    `Event: ${q.eventName.trim() || '[event name]'}`,
    `Type: ${cap(q.type)}`,
    `Location: ${q.place.trim() || '[location]'}`,
    `Date: ${q.date.trim() || '[date]'}`,
    `Expected audience: ${cap(q.audience)}`,
    ...(q.needs.trim() ? [`Additional requirements: ${q.needs.trim()}`] : []),
  ].join('\n');
}
