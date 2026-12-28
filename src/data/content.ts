import type { Cutout, Pending, Photo } from './types';

import teamPhoto from '../assets/stall/team.webp';
import teamServing from '../assets/stall/team-serving.webp';
import stallEvening from '../assets/stall/stall-evening.webp';
import stallDay from '../assets/stall/stall-day.webp';
import stallNight from '../assets/stall/stall-night.webp';
// Cut-out snacks and cups for the menu plate and the tea room (sources: src/assets/cutouts/README.md).
import cutSamosa from '../assets/cutouts/samosa.webp';
import cutRoll from '../assets/cutouts/chicken-roll.webp';
import cutCutlet from '../assets/cutouts/cutlet.webp';
import cutKallumakkaya from '../assets/cutouts/kallumakkaya.webp';
import cutMilkTea from '../assets/cutouts/milk-tea.webp';
import cutMunthiri from '../assets/cutouts/munthiri-kattan.webp';
import cutKappi from '../assets/cutouts/kattan-kappi.webp';
import cutPathil from '../assets/cutouts/irachi-pathil.webp';
import cutUnnakkaya from '../assets/cutouts/unnakkaya.webp';
import cutAda from '../assets/cutouts/chicken-ada.webp';
import cutUnda from '../assets/cutouts/chemmeen-unda.webp';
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
  stallNight: { src: stallNight, alt: 'People gathered around the stall at night' },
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
  },
  menu: {
    eyebrow: 'From the Malabar kitchen',
    title: 'Eleven snacks, <em>one tea-time table</em>',
    intro: 'Choose what you like and add it to your order. We confirm everything with you on WhatsApp.',
    /** Snacks in the homepage menu index, in order. Missing ids are skipped. */
    items: ['kallumakkaya', 'pathil', 'unnakkaya', 'kalmas', 'roll', 'cutlet', 'samosa', 'pola', 'ada', 'unda', 'mutta'],
    /**
     * Cut-outs for the round plate beside the menu, by menu id. A snack without
     * one shows an empty plate marked "Photograph coming". Only kallumakkaya and
     * irachi pathil are cut from our own photographs.
     */
    cutouts: {
      kallumakkaya: { src: cutKallumakkaya, alt: 'Kallumakkaya, a piece from our pan', stock: false },
      pathil: { src: cutPathil, alt: 'A slice of Irachi Pathil', stock: false },
      unnakkaya: { src: cutUnnakkaya, alt: 'An unnakkaya', stock: false },
      roll: { src: cutRoll, alt: 'A chicken roll', stock: false },
      cutlet: { src: cutCutlet, alt: 'A cutlet', stock: false },
      samosa: { src: cutSamosa, alt: 'A samosa', stock: true },
      ada: { src: cutAda, alt: 'A chicken ada', stock: false },
      unda: { src: cutUnda, alt: 'A chemmeen unda with a curry leaf', stock: false },
    } as Record<string, Cutout>,
  },
  teas: {
    /**
     * Drinks are poured at the stall and are not part of the pre-order. The only
     * way to order them ahead is a bulk order together with snacks (see `bulk`).
     */
    eyebrow: 'Hot drinks',
    title: 'Fresh cups, <em>only at the stall</em>',
    intro: 'We brew our drinks fresh at the stall, to go with the snacks. They are not part of the pre-order.',
    signatureLabel: 'Signature',
    /** The signature first, then the other two. */
    order: ['munthiri', 'milk', 'kappi'],
    signature: 'munthiri',
    /** Cut-out cups for the tea room, by menu id. All three are cut from stock photographs. */
    cutouts: {
      munthiri: { src: cutMunthiri, alt: 'A glass of Munthiri Kattan', stock: true },
      milk: { src: cutMilkTea, alt: 'A glass of milk tea', stock: true },
      kappi: { src: cutKappi, alt: 'A glass of Wayanadan Kattan Kappi', stock: true },
    } as Record<string, Cutout>,
    cutoutsNote: 'Cup pictures are cut from stock photographs.',
    bulk: {
      text: 'Want tea for a gathering? We take bulk orders of tea together with snacks.',
      label: 'Ask about a bulk order',
      message: 'Hello Chayapoothi, I would like to ask about a bulk order of tea and snacks.',
    },
  },
  /** Items in the quick-add list on the pre-order slip. */
  orderPreview: ['unnakkaya', 'pathil', 'kallumakkaya'],
  order: {
    eyebrow: 'Pre-order',
    title: 'Order ahead, <em>on WhatsApp</em>',
    intro: 'Choose your snacks here, then send the order to us on WhatsApp. No account, no app.',
    steps: [
      { title: 'Choose', text: 'Add snacks from the menu, or ask for something that isn’t on it.' },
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
  /** Under the order plate, before the names of snacks whose pictures are stock. */
  plateStockLabel: 'Cut from stock photographs',
  /**
   * The empty order page: an empty plate. Hovering one of the starter snacks
   * previews it on the plate; Add puts it in the order and the form appears.
   */
  empty: {
    label: 'Your order',
    titleLead: 'Your plate is',
    titleEm: 'empty',
    text: 'Nothing on it yet. Start with one of these, or look through the whole menu.',
    startWith: 'Start with',
    plateNote: 'Room for a few snacks',
    all: 'See all the snacks',
    /** Snacks offered on the empty page, by menu id (snacks only). */
    starters: ['kallumakkaya', 'pathil', 'unnakkaya'],
  },
};

export const snacksPage = {
  eyebrow: 'The menu',
  title: 'Snacks and <em>tea</em>',
  intro: 'Eleven Malabar snacks to choose from and pre-order on WhatsApp. Our hot drinks are poured fresh at the stall.',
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
  stockNote: 'Snack pictures marked “Stock image” are cut from stock photographs, for illustration until our own are ready.',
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
