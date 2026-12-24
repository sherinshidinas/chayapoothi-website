import type { MenuItem } from './types';

import kallumakkayaPan from '../assets/menu/kallumakkaya-pan.webp';
import irachiPathil from '../assets/menu/irachi-pathil.webp';
import unnakkaya from '../assets/menu/unnakkaya.webp';
import chickenRoll from '../assets/menu/chicken-roll.webp';
import kalmas from '../assets/menu/kalmas.webp';
import cutlet from '../assets/menu/cutlet.webp';
import munthiriStock from '../assets/menu/munthiri-kattan-stock.webp';
import kappiStock from '../assets/menu/kattan-kappi-stock.webp';
import milkTeaStock from '../assets/menu/milk-tea-stock.webp';

/**
 * The menu. No prices, ever.
 * - Descriptions are draft marketing lines (status "temporary") until checked.
 * - photo: null shows a "Photo to come" tray. Never use a made-up food photo.
 * - The three drink photos are stock pictures (stock: true) and are labelled
 *   on the site. Replace them with real photos when available.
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
    photo: { src: irachiPathil, alt: 'Irachi Pathil in a round pan' },
    available: true,
    allergens: null,
    status: 'temporary',
  },
  {
    id: 'unnakkaya',
    name: 'Unnakkaya',
    kind: 'snack',
    description: 'A traditional Malabar banana delicacy with a delightful filling.',
    photo: { src: unnakkaya, alt: 'Unnakkaya in a leaf tray' },
    available: true,
    allergens: null,
    status: 'temporary',
  },
  {
    id: 'roll',
    name: 'Chicken Roll',
    kind: 'snack',
    description: 'A crispy golden roll with a delicious chicken filling.',
    photo: { src: chickenRoll, alt: 'Chicken rolls in a leaf tray' },
    available: true,
    allergens: null,
    status: 'temporary',
  },
  {
    id: 'kalmas',
    name: 'Kalmas (Chicken)',
    kind: 'snack',
    description: 'A flavourful Malabar-style chicken snack with a satisfying bite.',
    photo: { src: kalmas, alt: 'Chicken kalmas in a leaf tray' },
    available: true,
    allergens: null,
    status: 'temporary',
  },
  {
    id: 'cutlet',
    name: 'Cutlet',
    kind: 'snack',
    description: 'A golden, crispy snack with a delicious savoury filling.',
    photo: { src: cutlet, alt: 'Cutlets in a leaf tray' },
    available: true,
    allergens: null,
    status: 'temporary',
  },
  {
    id: 'samosa',
    name: 'Creamy Chicken Samosa',
    kind: 'snack',
    description: 'A crispy samosa filled with rich, creamy chicken goodness.',
    photo: null,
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
    photo: null,
    available: true,
    allergens: null,
    status: 'temporary',
  },
  {
    id: 'unda',
    name: 'Chemmeen Unda',
    kind: 'snack',
    description: 'A flavourful seafood snack made with prawns.',
    photo: null,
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
    photo: { src: munthiriStock, alt: 'A glass of dark red grape tea', stock: true },
    available: true,
    allergens: null,
    status: 'temporary',
  },
  {
    id: 'kappi',
    name: 'Wayanadan Kattan Kappi',
    kind: 'drink',
    description: 'Traditional-style black coffee with a warm, comforting character.',
    photo: { src: kappiStock, alt: 'A glass of black coffee seen from above', stock: true },
    available: true,
    allergens: null,
    status: 'temporary',
  },
  {
    id: 'milk',
    name: 'Milk Tea',
    kind: 'drink',
    description: 'A comforting cup of milk tea brewed with Darjeeling tea leaves.',
    photo: { src: milkTeaStock, alt: 'Milk tea being poured from a kettle into a clay cup', stock: true },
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

/** Plain list the browser needs for the order (no images): id, name, available. */
export const menuIndex = menu.map(({ id, name, available }) => ({ id, name, available }));
export type MenuIndexEntry = (typeof menuIndex)[number];
