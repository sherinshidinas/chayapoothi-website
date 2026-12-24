import { atom } from 'nanostores';
import { persistentAtom } from '@nanostores/persistent';
import { useStore } from '@nanostores/react';
import { menuIndex } from '../data/menu';
import type { OrderDetails, OrderLine } from '../lib/whatsapp';

/**
 * The order, shared by every island on every page.
 *
 * - The cart (item id → quantity) and the "not on our menu" requests are kept
 *   in localStorage so they survive moving between pages and reloads.
 * - Personal details (name, phone, date, notes) are kept only in
 *   sessionStorage: they are gone when the tab is closed.
 */

export type Cart = Record<string, number>;
export interface CustomRequest {
  text: string;
  qty: number;
}

const MAX_QTY = 99;

function decodeObject(raw: string): Cart {
  try {
    const v: unknown = JSON.parse(raw);
    if (!v || typeof v !== 'object' || Array.isArray(v)) return {};
    const out: Cart = {};
    for (const [k, n] of Object.entries(v as Record<string, unknown>)) {
      if (typeof n === 'number' && n > 0) out[k] = Math.min(Math.floor(n), MAX_QTY);
    }
    return out;
  } catch {
    return {};
  }
}

function decodeRequests(raw: string): CustomRequest[] {
  try {
    const v: unknown = JSON.parse(raw);
    if (!Array.isArray(v)) return [];
    return v
      .filter((r): r is CustomRequest => !!r && typeof r.text === 'string' && typeof r.qty === 'number')
      .map((r) => ({ text: r.text.slice(0, 120), qty: Math.min(Math.max(1, Math.floor(r.qty)), MAX_QTY) }));
  } catch {
    return [];
  }
}

export const $cart = persistentAtom<Cart>('chayapoothi:cart', {}, {
  encode: JSON.stringify,
  decode: decodeObject,
});

export const $requests = persistentAtom<CustomRequest[]>('chayapoothi:requests', [], {
  encode: JSON.stringify,
  decode: decodeRequests,
});

/* ----------------------------------------------------------------- actions */

export function addOne(id: string) {
  const cart = $cart.get();
  $cart.set({ ...cart, [id]: Math.min((cart[id] ?? 0) + 1, MAX_QTY) });
}

export function removeOne(id: string) {
  const cart = { ...$cart.get() };
  const n = (cart[id] ?? 0) - 1;
  if (n > 0) cart[id] = n;
  else delete cart[id];
  $cart.set(cart);
}

export function addRequest(text: string, qty: number) {
  const clean = text.trim().slice(0, 120);
  if (!clean) return;
  $requests.set([...$requests.get(), { text: clean, qty: Math.min(Math.max(1, Math.floor(qty) || 1), MAX_QTY) }]);
}

export function removeRequest(index: number) {
  $requests.set($requests.get().filter((_, i) => i !== index));
}

export function clearOrder() {
  $cart.set({});
  $requests.set([]);
  resetDetails();
}

/* ----------------------------------------------------------------- reading */

/** Lines in menu order, leaving out anything no longer on the menu or switched off. */
export function cartLines(cart: Cart): (OrderLine & { id: string })[] {
  return menuIndex
    .filter((m) => m.available && (cart[m.id] ?? 0) > 0)
    .map((m) => ({ id: m.id, name: m.name, qty: cart[m.id]! }));
}

export function itemCount(cart: Cart, requests: CustomRequest[]): number {
  return cartLines(cart).reduce((s, l) => s + l.qty, 0) + requests.reduce((s, r) => s + r.qty, 0);
}

export const itemsLabel = (n: number) => (n === 1 ? '1 item' : `${n} items`);

/**
 * React hooks. They render the empty order on the server and while an island
 * hydrates, then switch to the saved order. (`ssr: 'initial'` is not enough:
 * a persistent atom's initial value is the one already read from storage.)
 */
const EMPTY_CART: Cart = Object.freeze({}) as Cart;
const NO_REQUESTS: CustomRequest[] = Object.freeze([]) as unknown as CustomRequest[];
export const useCart = () => useStore($cart, { ssr: () => EMPTY_CART });
export const useRequests = () => useStore($requests, { ssr: () => NO_REQUESTS });

export function useItemCount() {
  return itemCount(useCart(), useRequests());
}

/* ------------------------------------------------------- personal details */

const DETAILS_KEY = 'chayapoothi:details';

export const emptyDetails: OrderDetails = {
  date: '',
  time: '',
  how: 'collect',
  name: '',
  phone: '',
  note: '',
  extra: '',
};

export const $details = atom<OrderDetails>(emptyDetails);

if (typeof window !== 'undefined') {
  try {
    const saved = window.sessionStorage.getItem(DETAILS_KEY);
    if (saved) $details.set({ ...emptyDetails, ...(JSON.parse(saved) as Partial<OrderDetails>) });
  } catch {
    /* storage blocked: details simply are not remembered */
  }
  $details.listen((v) => {
    try {
      window.sessionStorage.setItem(DETAILS_KEY, JSON.stringify(v));
    } catch {
      /* ignore */
    }
  });
}

export function setDetail<K extends keyof OrderDetails>(key: K, value: OrderDetails[K]) {
  $details.set({ ...$details.get(), [key]: value });
}

export function resetDetails() {
  $details.set(emptyDetails);
}

export const useDetails = () => useStore($details, { ssr: () => emptyDetails });
