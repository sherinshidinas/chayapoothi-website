import type { MenuItem } from './types';

// Chayapoothi's own photographs.
import kallumakkayaPan from '../assets/menu/kallumakkaya-pan.webp';
// Single pieces on white, one per snack (src/assets/menu/single/). The site shows
// them as cut-outs on a plate (src/assets/cutouts/, home.menu.cutouts).
import pathilOne from '../assets/menu/single/irachi-pathil.webp';
import unnakkayaOne from '../assets/menu/single/unnakkaya.webp';
import rollOne from '../assets/menu/single/chicken-roll.webp';
import cutletOne from '../assets/menu/single/cutlet.webp';
import adaOne from '../assets/menu/single/chicken-ada.webp';
import undaOne from '../assets/menu/single/chemmeen-unda.webp';
// Our earlier tray photos are kept in src/assets/menu/ (irachi-pathil, unnakkaya,
// chicken-roll, kalmas, cutlet); kalmas has no single-piece photograph yet.

// Temporary stock photographs (free Pexels licence), always labelled "Stock image".
// All share one warm, low-key grade (see src/assets/stock/README.md) so they sit together.
// Replace each with Chayapoothi's own photo, then remove `stock` and `credit`.
import samosaStock from '../assets/stock/samosa.webp';
import munthiriStock from '../assets/stock/munthiri-kattan.webp';
import kappiStock from '../assets/stock/kattan-kappi.webp';
import milkTeaStock from '../assets/stock/milk-tea.webp';

const pexels = (photographer: string, url: string) => ({ photographer, library: 'Pexels' as const, url });

/**
 * The menu. No prices, ever.
 * - Descriptions are draft marketing lines (status "temporary") until checked.
 * - photo: null shows a "Photograph coming" placeholder. Never use a made-up
 *   food photo, and only use a stock photo that genuinely shows the same dish.
 * - Stock photos (stock: true) are labelled on the site.
 * - Set available: false to show "Not available today".
 */
export const menu: MenuItem[] = [
  {
    id: 'kallumakkaya',
    name: 'Kallumakkaya',
    kind: 'snack',
    description: 'A beloved Malabar seafood delicacy, prepared with traditional flavours.',
    photo: { src: kallumakkayaPan, alt: 'Kallumakkaya frying in a black pan' },
    available: true,
    allergens: null,
    status: 'temporary',
  },
  {
    id: 'pathil',
    name: 'Irachi Pathil',
    kind: 'snack',
    description: 'A traditional Malabar savoury with a flavourful meat filling.',
    photo: { src: pathilOne, alt: 'A slice of Irachi Pathil showing its layers of meat filling' },
    available: true,
    allergens: null,
    status: 'temporary',
  },
  {
    id: 'unnakkaya',
    name: 'Unnakkaya',
    kind: 'snack',
    description: 'A traditional Malabar banana delicacy with a delightful filling.',
    photo: { src: unnakkayaOne, alt: 'A single golden-brown unnakkaya' },
    available: true,
    allergens: null,
    status: 'temporary',
  },
  {
    id: 'roll',
    name: 'Chicken Roll',
    kind: 'snack',
    description: 'A crispy golden roll with a delicious chicken filling.',
    photo: { src: rollOne, alt: 'A single crumbed chicken roll' },
    available: true,
    allergens: null,
    status: 'temporary',
  },
  {
    id: 'kalmas',
    name: 'Kalmas (Chicken)',
    kind: 'snack',
    description: 'A flavourful Malabar-style chicken snack with a satisfying bite.',
    // No stock photograph shows kalmas accurately, so it waits for our own.
    photo: null,
    available: true,
    allergens: null,
    status: 'temporary',
  },
  {
    id: 'cutlet',
    name: 'Cutlet',
    kind: 'snack',
    description: 'A golden, crispy snack with a delicious savoury filling.',
    photo: { src: cutletOne, alt: 'A single round crumbed cutlet' },
    available: true,
    allergens: null,
    status: 'temporary',
  },
  {
    id: 'samosa',
    name: 'Creamy Chicken Samosa',
    kind: 'snack',
    description: 'A crispy samosa filled with rich, creamy chicken goodness.',
    photo: {
      src: samosaStock,
      alt: 'Crisp triangular samosas on a wooden plate',
      stock: true,
      credit: pexels('itsemshuvo', 'https://www.pexels.com/photo/delicious-samosas-on-a-wooden-plate-36170557/'),
    },
    available: true,
    allergens: null,
    status: 'temporary',
  },
  {
    id: 'pola',
    name: 'Irani Pola (Chicken)',
    kind: 'snack',
    description: 'A savoury chicken preparation inspired by traditional Malabar flavours.',
    photo: null,
    available: true,
    allergens: null,
    status: 'temporary',
  },
  {
    id: 'ada',
    name: 'Chicken Ada Porichath',
    kind: 'snack',
    description: 'A crispy fried Malabar-style ada with a delicious chicken filling.',
    photo: { src: adaOne, alt: 'Chicken ada porichath: half-moon fried pastries with twisted edges' },
    available: true,
    allergens: null,
    status: 'temporary',
  },
  {
    id: 'unda',
    name: 'Chemmeen Unda',
    kind: 'snack',
    description: 'A flavourful seafood snack made with prawns.',
    photo: { src: undaOne, alt: 'A single chemmeen unda topped with a fried curry leaf' },
    available: true,
    allergens: null,
    status: 'temporary',
  },
  {
    id: 'mutta',
    name: 'Mutta Nirachath',
    kind: 'snack',
    description: 'A traditional Malabar-style stuffed egg preparation.',
    photo: null,
    available: true,
    allergens: null,
    status: 'temporary',
  },
  {
    id: 'munthiri',
    name: 'Munthiri Kattan',
    kind: 'drink',
    description: 'Our distinctive grape tea, served with its beautiful fruity character.',
    photo: {
      src: munthiriStock,
      alt: 'A glass of deep ruby tea against a dark background',
      stock: true,
      credit: pexels('Doğu Tuncer', 'https://www.pexels.com/photo/glass-of-turkish-tea-16401751/'),
      focus: '50% 62%',
    },
    available: true,
    allergens: null,
    status: 'temporary',
  },
  {
    id: 'kappi',
    name: 'Wayanadan Kattan Kappi',
    kind: 'drink',
    description: 'Traditional-style black coffee with a warm, comforting character.',
    photo: {
      src: kappiStock,
      alt: 'A small glass of black coffee on a dark table',
      stock: true,
      credit: pexels('olha-ruskykh', 'https://www.pexels.com/photo/coffee-in-a-glass-6166818/'),
    },
    available: true,
    allergens: null,
    status: 'temporary',
  },
  {
    id: 'milk',
    name: 'Milk Tea',
    kind: 'drink',
    description: 'A comforting cup of milk tea brewed with Darjeeling tea leaves.',
    photo: {
      src: milkTeaStock,
      alt: 'A glass of milk tea on a wooden table',
      stock: true,
      credit: pexels('vishranthanadka7', 'https://www.pexels.com/photo/authentic-indian-masala-chai-glass-close-up-37186989/'),
    },
    available: true,
    allergens: null,
    status: 'temporary',
  },
];

export const snacks = menu.filter((m) => m.kind === 'snack');
export const drinks = menu.filter((m) => m.kind === 'drink');

const byId = new Map(menu.map((m) => [m.id, m]));
export function getItem(id: string): MenuItem {
  const item = byId.get(id);
  if (!item) throw new Error(`Unknown menu item "${id}" (check src/data/menu.ts)`);
  return item;
}

/** Look several items up by id, skipping ids that are not on the menu. */
export function findItems(ids: readonly string[]): MenuItem[] {
  return ids.map((id) => byId.get(id)).filter((m): m is MenuItem => m !== undefined);
}

/**
 * Only snacks can be pre-ordered. Drinks are poured at the stall (bulk orders of
 * tea with snacks are asked about on WhatsApp instead), so they never enter the cart.
 */
export const isOrderable = (m: Pick<MenuItem, 'kind'>) => m.kind === 'snack';

/**
 * Plain list the browser needs for the order (no images): id, name, available.
 * Snacks only, so a drink saved in an older cart simply drops out.
 */
export const menuIndex = menu.filter(isOrderable).map(({ id, name, available }) => ({ id, name, available }));
export type MenuIndexEntry = (typeof menuIndex)[number];
