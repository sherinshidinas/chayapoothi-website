import type { Pending } from './types';

/**
 * Business details used across the site.
 * Replace a Pending value by setting `value` and `status: 'confirmed'`.
 */
export const business = {
  name: 'Chayapoothi',
  tagline: 'Every Bite Tells a Malabar Story',
  /** Where we are, as shown in the footer, the About page and link previews. */
  basedIn: 'Kakkanad, Kochi',

  whatsapp: {
    /** Country code + number, digits only. Used for wa.me links. */
    number: '918921050055',
    display: '+91 89210 50055',
  },
  instagram: {
    handle: '@chayapoothi',
    url: 'https://www.instagram.com/chayapoothi/',
  },

  email: {
    value: null,
    placeholder: '[To be confirmed]',
    status: 'missing',
  } as Pending<string>,

  /** Days of notice needed for a pre-order. Sets the earliest date customers can pick. */
  orderNoticeDays: {
    value: null,
    placeholder: '[We need this much notice: to be confirmed]',
    status: 'missing',
  } as Pending<number>,

  /** Earliest and latest time customers can pick, 24-hour "HH:MM". */
  orderHours: {
    value: null,
    placeholder: '[Pre-order hours to be confirmed]',
    status: 'missing',
  } as Pending<{ from: string; to: string }>,

  collection: {
    value: null,
    placeholder: '[Place and hours to be confirmed]',
    status: 'missing',
  } as Pending<string>,

  delivery: {
    value: null,
    placeholder: '[Areas to be confirmed]',
    status: 'missing',
  } as Pending<string>,

  /** What organisers need to know before inviting us. */
  stallNeeds: {
    value: null,
    placeholder: '[Stall size, power, water and how far we travel: to be confirmed]',
    status: 'missing',
  } as Pending<string>,

  /**
   * While true, events whose dates are not confirmed still show those dates,
   * labelled "Sample date, to be confirmed". Set to false before launch so
   * unconfirmed dates are hidden instead.
   */
  showSampleDates: true,
} as const;

export const whatsappUrl = (text?: string) =>
  `https://wa.me/${business.whatsapp.number}` + (text ? `?text=${encodeURIComponent(text)}` : '');
