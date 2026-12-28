import type { ImageMetadata } from 'astro';

/**
 * How sure we are about a piece of content.
 * - confirmed: checked with Chayapoothi, safe to publish.
 * - temporary: sample or draft text that must be replaced or checked.
 * - missing:   we have nothing yet; a [bracketed] placeholder is shown.
 * Everything that is not "confirmed" is listed on /content-check (dev only).
 */
export type ContentStatus = 'confirmed' | 'temporary' | 'missing';

/** A value we may not have yet. While `value` is null the placeholder is shown. */
export interface Pending<T> {
  value: T | null;
  placeholder: string;
  status: ContentStatus;
}

export interface Photo {
  src: ImageMetadata;
  alt: string;
  /**
   * Stock photos must never be presented as the real product: every one is
   * shown with a "Stock image" label. Replace them with Chayapoothi's own photos.
   */
  stock?: boolean;
  /** Where a stock photo came from (all free-licence libraries). */
  credit?: PhotoCredit;
  /** Focal point for object-position, e.g. "50% 40%". Defaults to the centre. */
  focus?: string;
}

/**
 * A snack or cup cut out of its photograph, on a transparent background. Shown
 * on the round "plate" in the homepage menu and in the tea room, never in a box.
 */
export interface Cutout {
  src: ImageMetadata;
  alt: string;
  /** Cut from a stock photograph (true, labelled on the site) or from our own (false). */
  stock: boolean;
}

export interface PhotoCredit {
  photographer: string;
  library: 'Unsplash' | 'Pexels' | 'Pixabay';
  url: string;
}

export type MenuKind = 'snack' | 'drink';

export interface MenuItem {
  id: string;
  name: string;
  kind: MenuKind;
  description: string;
  /** Real product photo, a labelled stock photo, or null for a "Photo to come" tray. */
  photo: Photo | null;
  /** Switch off to show "Not available today"; the item also drops out of carts. */
  available: boolean;
  /** Ingredients and allergy notes. Null shows "[To be confirmed]". */
  allergens: string | null;
  status: ContentStatus;
}

export type EventCategory =
  | 'Flea Market'
  | 'Exhibition'
  | 'Food Festival'
  | 'School Event'
  | 'College Event'
  | 'Corporate Event'
  | 'Other Event';

export interface StallEvent {
  /** Used in the address: /events/<slug> */
  slug: string;
  name: string;
  /** Venue name, if known. */
  venue: string | null;
  city: string;
  region: string;
  /** ISO dates, e.g. "2026-12-01". endDate is null for one-day events. */
  startDate: string;
  endDate: string | null;
  /** Opening hours text, e.g. "4 pm to 10 pm". */
  hours: string | null;
  /** False until Chayapoothi confirms the dates. Unconfirmed dates are never shown as fact. */
  datesConfirmed: boolean;
  category: EventCategory;
  /** A few sentences about the event. Null shows a placeholder. */
  description: string | null;
  photos: Photo[];
  directionsUrl: string | null;
  /** Customers can pre-order for this event. */
  preOrders: boolean;
  /** Customers can collect pre-orders at the stall. */
  stallCollection: boolean;
  /**
   * Used while the dates are not confirmed. Once datesConfirmed is true,
   * the site works out past or upcoming from the dates itself.
   */
  status: 'upcoming' | 'past';
  contentStatus: ContentStatus;
}
