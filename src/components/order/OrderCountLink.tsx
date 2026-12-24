import { itemsLabel, useItemCount } from '../../stores/order';

/** "Your order" / "Your order, 3 items" pill in the header. */
export default function OrderCountLink({ current = false }: { current?: boolean }) {
  const n = useItemCount();
  return (
    <a href="/order/" className="header-order" aria-current={current ? 'page' : undefined}>
      Your order
      {n > 0 && (
        <span>
          , <span className="qty-n" key={n}>{itemsLabel(n)}</span>
        </span>
      )}
    </a>
  );
}
