/**
 * The order as a plate seen from above. Every snack in the order sits on it as
 * a cut-out: up to three pieces each (a count chip gives bigger numbers), arranged so
 * the plate looks laid, not stacked. New snacks drop onto the plate; when the
 * number of snacks changes, the others glide to their new places.
 * Snacks without a cut-out get a small token with their first letter, never a
 * made-up picture. The plate is decoration: the order list carries the names.
 */

export interface PlateCut {
  src: string;
  /** 280w and 560w versions; pieces are drawn at most about 280px wide. */
  srcSet: string;
  width: number;
  height: number;
  /** Cut from a stock photograph. */
  stock: boolean;
}

export interface PlateItem {
  id: string;
  name: string;
  qty: number;
}

interface Props {
  items: PlateItem[];
  cuts: Record<string, PlateCut>;
  /** Shown in the middle while the plate is empty. */
  note?: string;
  className?: string;
}

interface Spot {
  x: number;
  y: number;
  /** Width as a percentage of the plate. */
  s: number;
}

const rad = (deg: number) => (deg * Math.PI) / 180;

/** Where each snack sits, as percentages of the plate. */
function spots(n: number): Spot[] {
  if (n <= 0) return [];
  if (n === 1) return [{ x: 50, y: 50, s: 54 }];
  if (n <= 5) {
    const r = [0, 0, 17, 19, 20, 21][n]!;
    const s = [0, 0, 36, 32, 29, 26][n]!;
    const start = n === 2 ? 200 : -90;
    return Array.from({ length: n }, (_, i) => {
      const a = rad(start + (360 / n) * i);
      return { x: 50 + r * Math.cos(a), y: 50 + r * Math.sin(a), s };
    });
  }
  // Six or more: one in the middle, the rest in a ring (a wider ring when full).
  const ring = n - 1;
  const r = n >= 8 ? 28 : 26;
  const s = Math.max(18, 27 - (n - 6) * 1.6);
  return [
    { x: 50, y: 50, s: s + 4 },
    ...Array.from({ length: ring }, (_, i) => {
      const a = rad(-90 + (360 / ring) * i);
      return { x: 50 + r * Math.cos(a), y: 50 + r * Math.sin(a), s };
    }),
  ];
}

/** A small, steady tilt per snack so the plate looks hand-laid. */
const tilt = (id: string) => ([...id].reduce((h, c) => h + c.charCodeAt(0), 0) % 31) - 15;

/** Rendered width of a cut-out on the order plate: small on phones, up to about 280px on wide screens. */
export const CUT_SIZES = '(min-width: 1024px) 280px, 140px';

export default function SnackPlate({ items, cuts, note, className }: Props) {
  const placed = spots(items.length);
  return (
    <span className={`snack-plate${items.length ? ' is-laid' : ''}${className ? ` ${className}` : ''}`} aria-hidden="true">
      {note && <span className="snack-plate__note">{note}</span>}
      {items.map((it, i) => {
        const spot = placed[i]!;
        const cut = cuts[it.id];
        // Cut-outs show up to three pieces; a letter token shows once. A chip counts the rest.
        const pieces = cut ? Math.min(Math.max(it.qty, 1), 3) : 1;
        return (
          <span
            key={it.id}
            className="snack-plate__item"
            style={{ left: `${spot.x}%`, top: `${spot.y}%`, width: `${spot.s}%`, zIndex: 10 + i, ['--tilt' as string]: `${tilt(it.id)}deg` }}
          >
            {Array.from({ length: pieces }, (_, k) => (
              <span key={k} className={`snack-plate__piece snack-plate__piece--${k}`}>
                {cut ? (
                  <img src={cut.src} srcSet={cut.srcSet} sizes={CUT_SIZES} width={cut.width} height={cut.height} alt="" className="snack-plate__cut" />
                ) : (
                  <span className="snack-plate__token">{it.name.charAt(0)}</span>
                )}
              </span>
            ))}
            {it.qty > pieces && <span className="snack-plate__count">×{it.qty}</span>}
          </span>
        );
      })}
    </span>
  );
}
