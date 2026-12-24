import type { Pending, Photo } from './types';

import teamPhoto from '../assets/stall/team.webp';
import teamServing from '../assets/stall/team-serving.webp';
import stallEvening from '../assets/stall/stall-evening.webp';
import stallDay from '../assets/stall/stall-day.webp';
// Temporary stock photographs (free Pexels licence), labelled "Stock image" on the site.
import teaTimeSpread from '../assets/stock/tea-time-spread.webp';
import chaiPour from '../assets/stock/chai-pour.webp';
// Stock photographs of the two places (not of us): Kochi's fishing nets, Wayanad's hills.
import kochiPhoto from '../assets/places/kochi.webp';
import wayanadPhoto from '../assets/places/wayanad.webp';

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

export const footer = {
  /** Closing line; <em> sets a word in italic. */
  line: 'Every bite tells a <em>Malabar</em> story.',
  roots: 'Malabar snacks and tea. Based in Kochi, rooted in Wayanad, Kerala.',
  photoNote: 'Some food photographs are stock images, shown until our own are ready.',
};

export const photos = {
  team: { src: teamPhoto, alt: 'The Chayapoothi team at their stall' },
  teamServing: { src: teamServing, alt: 'Two of the team serving at the counter' },
  stallEvening: { src: stallEvening, alt: 'A customer at the Chayapoothi stall in the evening' },
  stallDay: { src: stallDay, alt: 'The Chayapoothi stall during the day' },
  // Stock: mood pictures only, never presented as our food or our stall.
  teaTimeSpread: {
    src: teaTimeSpread,
    alt: 'A steel plate of Kerala tea-time snacks with glasses of black tea',
    stock: true,
    credit: { photographer: 'saveurssecretes', library: 'Pexels', url: 'https://www.pexels.com/photo/cooked-food-on-stainless-bowl-13220344/' },
  },
  /** The arched photograph in the homepage hero. */
  heroTea: {
    src: chaiPour,
    alt: 'Tea being poured from one cup to another over a stove',
    stock: true,
    credit: { photographer: 'preyansh-patel', library: 'Pexels', url: 'https://www.pexels.com/photo/street-vendor-preparing-traditional-chai-tea-37867755/' },
  },
  kochi: {
    src: kochiPhoto,
    alt: 'Chinese fishing nets in silhouette against the evening sun, Kochi',
    stock: true,
    credit: { photographer: 'Sruthik Koneti', library: 'Pexels', url: 'https://www.pexels.com/photo/chinese-fishing-nets-at-sunset-in-kochi-india-40063712/' },
  },
  wayanad: {
    src: wayanadPhoto,
    alt: 'Misty ridges at sunset in the Wayanad hills',
    stock: true,
    credit: { photographer: 'Muhammed Shasal A V', library: 'Pexels', url: 'https://www.pexels.com/photo/sun-setting-on-horizon-in-mountains-landscape-16725257/' },
  },
} satisfies Record<string, Photo>;

export const home = {
  hero: {
    kicker: 'Malabar snacks & tea',
    places: 'Based in Kochi · Rooted in Wayanad',
    /** The tagline, one entry per line; <em> sets a word in italic. */
    titleLines: ['Every bite tells', 'a <em>Malabar</em> story'],
    text: 'Malabar snacks and hot teas. Pre-order them on WhatsApp, or find our stall at flea markets, exhibitions and food festivals around Kochi.',
    /** Key in `photos` for the arched photograph. */
    image: 'heroTea' as const,
    /** Menu id of the smaller photograph laid over it (our own photo). */
    inset: 'kallumakkaya',
    insetLabel: 'In the pan',
    /** Text around the small seal. */
    seal: 'Kochi · Wayanad · Malabar snacks & tea · ',
  },
  inThePan: 'kallumakkaya',
  menu: {
    eyebrow: 'From the Malabar kitchen',
    title: 'Eleven snacks, <em>one tea-time table</em>',
    intro: 'Choose what you like and add it to your order. We confirm everything with you on WhatsApp.',
    /** Snacks in the homepage menu index, in order. Missing ids are skipped. */
    items: ['kallumakkaya', 'pathil', 'unnakkaya', 'kalmas', 'roll', 'cutlet', 'samosa', 'pola', 'ada', 'unda', 'mutta'],
  },
  teas: {
    eyebrow: 'The tea room',
    title: 'Three cups, <em>one signature</em>',
    intro: 'A creamy milk tea, a Wayanadan black coffee, and the cup people ask for by name: Munthiri Kattan, our grape tea.',
    signatureLabel: 'Our signature',
    /** The signature first, then the other two. */
    order: ['munthiri', 'milk', 'kappi'],
    signature: 'munthiri',
  },
  /** Items in the quick-add list on the pre-order slip. */
  orderPreview: ['unnakkaya', 'pathil', 'munthiri'],
  order: {
    eyebrow: 'Pre-order',
    title: 'Order ahead, <em>on WhatsApp</em>',
    intro: 'Choose your snacks and teas here, then send the order to us on WhatsApp. No account, no app.',
    steps: [
      { title: 'Choose', text: 'Add snacks and teas from the menu, or ask for something that isn’t on it.' },
      {
        title: 'Tell us when',
        text: 'Pick a date and time and add your name and phone number. If an event has stall collection, you can pick your order up there.',
      },
      { title: 'Send it on WhatsApp', text: 'Check the message, then press send in WhatsApp.' },
    ],
  },
  story: {
    eyebrow: 'Our roots',
    title: 'Based in Kochi, <em>rooted in Wayanad</em>',
    caption: 'The Chayapoothi team at the stall',
    /** Two places, set like a map legend. Coordinates are the towns' own. */
    places: [
      { role: 'Based in', name: 'Kochi', coords: '9.9° N · 76.3° E', text: 'Our base, and the city where you will find our stall.' },
      { role: 'Rooted in', name: 'Wayanad', coords: '11.6° N · 76.1° E', text: 'Our native place, in the hills of northern Kerala.' },
    ],
  },
  events: {
    eyebrow: 'At the stall',
    title: 'Meet us at <em>the stall</em>',
    intro: 'We set up at flea markets, exhibitions and food festivals around Kochi.',
    caption: 'Our stall, in the evening',
  },
  invite: {
    eyebrow: 'For organisers',
    title: 'Bring Chayapoothi to <em>your event</em>',
    intro: 'Tell us a little about your event. We’ll take it from there on WhatsApp.',
    goodFor: 'Flea markets, exhibitions, food festivals, school, college and corporate events',
  },
  about: {
    eyebrow: 'About us',
    title: 'Based in Kochi, <em>rooted in Wayanad</em>',
    caption: 'The Chayapoothi team at the stall',
  },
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
  eyebrow: 'The menu',
  title: 'Snacks and <em>tea</em>',
  intro: 'Eleven Malabar snacks and three hot drinks. Choose what you like and send us your order on WhatsApp.',
  featured: 'kallumakkaya',
  featuredLabel: 'In the pan',
  /**
   * Order of the snack grid. Snacks missing from this list are added at the
   * end automatically; the featured snack is shown above the grid instead.
   */
  order: ['pathil', 'unnakkaya', 'kalmas', 'roll', 'cutlet', 'samosa', 'unda', 'pola', 'ada', 'mutta'],
  snacksTitle: 'The <em>snacks</em>',
  requestTitle: 'Something not on our menu?',
  requestText: 'Ask for it here. We’ll tell you on WhatsApp if we can make it.',
  drinksTitle: 'The <em>hot drinks</em>',
  drinksIntro: 'Brewed to go with the snacks. Munthiri Kattan, our grape tea, is the one people ask about.',
  stockNote: 'Photographs marked “Stock image” are for illustration only. Our own are coming soon.',
};

export const eventsPage = {
  eyebrow: 'Events',
  title: 'Meet us at the <em>stall</em>',
  intro: 'We bring our snacks and teas to flea markets, exhibitions and food festivals. Here is where to find us next, and where we have been.',
  pastTitle: 'Where we’ve <em>been</em>',
  laterTitle: 'Also coming up',
  noUpcomingTitle: 'Our next event isn’t confirmed yet',
  noUpcomingText: 'Follow us to see new dates when we have them.',
  inviteTitle: 'Planning an <em>event</em>?',
  inviteText: 'Tell us about it. We’ll reply on WhatsApp.',
  descriptionPlaceholder: '[Two or three sentences about the event, in your own words]',
};

export const invitePage = {
  eyebrow: 'For organisers',
  title: 'Invite Chayapoothi to <em>your event</em>',
  formTitle: 'Tell us about <em>it</em>',
  formIntro: 'Fill in the sentence. Your message updates as you type, and goes to our WhatsApp when you press send.',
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
  eyebrow: 'About us',
  title: 'Every bite tells a <em>Malabar</em> story',
  places: {
    kochi: { label: 'Based in', name: 'Kochi', text: 'Our base. You can meet us at flea markets, exhibitions and food festivals around the city.' },
    wayanad: { label: 'Rooted in', name: 'Wayanad', text: 'Our native place, in the hills of northern Kerala.' },
  },
  storyTitle: 'Our <em>story</em>',
  rootsTitle: ['Based in Kochi,', 'rooted in Wayanad'],
  rootsText:
    'Chayapoothi is a Malabar snacks and tea brand based in Kochi. Our native place is Wayanad, Kerala.',
  story: {
    value: null,
    placeholder: '[Your story: how Chayapoothi began, in your own words]',
    status: 'missing',
  } as Pending<string>,
};
