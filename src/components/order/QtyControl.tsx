import { addOne, removeOne, useCart } from '../../stores/order';

interface Props {
  id: string;
  name: string;
  available?: boolean;
  /** "light" sits on Milk tea or Steam; "dark" sits on Board, Munthiri or Maroon. */
  tone?: 'light' | 'dark';
}

function Plus() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}
function Minus() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M2 8h12" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

/**
 * "Add" button that turns into − n + once something is added.
 * Every copy of the same item on every page stays in step through the store.
 */
export default function QtyControl({ id, name, available = true, tone = 'light' }: Props) {
  const cart = useCart();
  const n = cart[id] ?? 0;

  if (!available) {
    return <span className="qty-off">Not available today</span>;
  }

  if (n === 0) {
    return (
      <button type="button" className={`qty-add qty--${tone}`} aria-label={`Add ${name}`} onClick={() => addOne(id)}>
        <Plus />
        Add
      </button>
    );
  }

  return (
    <div className={`qty-pill qty--${tone}`} role="group" aria-label={`${name} in your order`}>
      <button type="button" aria-label={`Remove one ${name}`} onClick={() => removeOne(id)}>
        <Minus />
      </button>
      <span className="qty-n" aria-live="polite" key={n}>
        {n}
      </span>
      <button type="button" aria-label={`Add one more ${name}`} onClick={() => addOne(id)}>
        <Plus />
      </button>
    </div>
  );
}
