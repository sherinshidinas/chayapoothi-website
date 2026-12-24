import type { Pending } from './types';

import teamPhoto from '../assets/stall/team.webp';
import teamServing from '../assets/stall/team-serving.webp';
import stallEvening from '../assets/stall/stall-evening.webp';
import stallDay from '../assets/stall/stall-day.webp';
import panPhone from '../assets/menu/kallumakkaya-pan-phone.webp';

/**
 * Page wording that is not menu, event or business data.
 * Text in [square brackets] is a placeholder waiting for Chayapoothi's own words.
 */

export const nav = [
  { href: '/snacks/', label: 'Snacks and tea' },
  { href: '/events/', label: 'Events' },
  { href: '/invite/', label: 'Invite us' },
  { href: '/about/', label: 'About' },
] as const;

export const photos = {
  team: { src: teamPhoto, alt: 'The Chayapoothi team at their stall' },
  teamServing: { src: teamServing, alt: 'Two of the team serving at the counter' },
  stallEvening: { src: stallEvening, alt: 'A customer at the Chayapoothi stall in the evening' },
  stallDay: { src: stallDay, alt: 'The Chayapoothi stall during the day' },
  panPhone: { src: panPhone, alt: 'Kallumakkaya frying in a black pan' },
};

export const home = {
  heroTitle: ['Every Bite Tells', 'a Malabar Story'],
  heroText: 'Malabar snacks and tea. Based in Kochi, with our roots in Wayanad.',
  inThePan: 'kallumakkaya',
  /** Snacks with tray photos, in the order they appear around the Irachi Pathil. */
  trays: ['unnakkaya', 'roll', 'kalmas', 'cutlet'],
  centrePiece: 'pathil',
  /** The five snacks without a photo, listed under the Irachi Pathil. */
  list: ['samosa', 'pola', 'ada', 'unda', 'mutta'],
  featuredTea: 'munthiri',
  /** Items shown in the "Pre-order on WhatsApp" preview. */
  orderPreview: ['unnakkaya', 'pathil', 'munthiri'],
  orderTitle: ['Pre-order', 'on WhatsApp'],
  stallNote:
    'Coming to one of our events? When stall collection is open, pick the event and collect your order there.',
  stallNoteShort:
    'Add your date, time, name and phone number. If an event has stall collection, you can pick your order up there.',
  eventsTitle: ['Meet us', 'at the', 'stall'],
  inviteTitle: ['Have us at', 'your event'],
  inviteText:
    'For flea markets, exhibitions, food festivals and other events. Start here, then send us the details on WhatsApp.',
  aboutTitle: 'Based in Kochi, rooted in Wayanad',
  aboutText:
    'Chayapoothi is a Malabar snacks and tea brand based in Kochi. Our native place is Wayanad, Kerala. You can meet us at flea markets, exhibitions and food festivals.',
  aboutStory: {
    value: null,
    placeholder: '[Your story, in two or three sentences]',
    status: 'missing',
  } as Pending<string>,
};

export const orderCopy = {
  confirmNote: 'Your order is confirmed only after we reply to you on WhatsApp.',
  sendNote: 'WhatsApp opens with this message ready. You press send there.',
  noEventNote: 'Follow us to see new dates when we have them.',
};

export const snacksPage = {
  title: ['Snacks', 'and tea'],
  intro: 'Choose what you like and send us your order on WhatsApp.',
  featured: 'kallumakkaya',
  /**
   * Order of the snack list, read left, right, left, right on wide screens.
   * Snacks missing from this list are added at the end automatically.
   */
  order: ['pathil', 'kalmas', 'unnakkaya', 'cutlet', 'roll', 'samosa', 'pola', 'ada', 'unda', 'mutta'],
  requestTitle: 'Something not on our menu?',
  requestText: 'Ask for it here. We’ll tell you on WhatsApp if we can make it.',
  stockNote: 'Drink photos are for illustration. Our own photos are coming soon.',
};

export const eventsPage = {
  title: ['Meet us', 'at the', 'stall'],
  noUpcomingTitle: 'Our next event isn’t confirmed yet',
  noUpcomingText: 'Follow us to see new dates when we have them.',
  inviteTitle: 'Planning an event?',
  inviteText: 'We’d like to hear about it.',
  descriptionPlaceholder: '[Two or three sentences about the event, in your own words]',
};

export const invitePage = {
  title: 'Invite Chayapoothi to your event',
  intro:
    'Tell us about your flea market, exhibition, food festival or other event. Your details go straight to our WhatsApp.',
  facts: {
    bring: '11 Malabar snacks and 3 hot drinks',
  },
  eventTypes: [
    'flea market',
    'exhibition',
    'food festival',
    'school or college event',
    'corporate event',
    'other event',
  ],
  audienceSizes: ['not sure yet', 'under 100', '100 to 500', '500 to 1,000', 'more than 1,000'],
};

export const aboutPage = {
  title: 'Every Bite Tells a Malabar Story',
  rootsTitle: ['Based in Kochi,', 'rooted in Wayanad'],
  rootsText:
    'Chayapoothi is a Malabar snacks and tea brand based in Kochi. Our native place is Wayanad, Kerala.',
  story: {
    value: null,
    placeholder: '[Your story: how Chayapoothi began, in your own words]',
    status: 'missing',
  } as Pending<string>,
  wayanadPhoto: {
    value: null,
    placeholder: 'Photo of Wayanad to come',
    status: 'missing',
  } as Pending<string>,
};
