import { ShoppingBag } from 'lucide-react';
import { itemsLabel, useItemCount } from '../../stores/order';

/** Header link to the order page: a bag and count on phones, "Your order" pill from 900px. */
export default function OrderCountLink({ current = false }: { current?: boolean }) {
  const n = useItemCount();
  return (
    <a
      href="/order/"
      className={n > 0 ? 'header-order' : 'header-order header-order--empty'}
      aria-current={current ? 'page' : undefined}
      aria-label={n > 0 ? `Your order, ${itemsLabel(n)}` : 'Your order'}
    >
      <ShoppingBag className="header-order__icon" size={22} strokeWidth={1.5} aria-hidden="true" />
      <span className="header-order__text">Your order</span>
      {n > 0 && (
        <span className="header-order__count" key={n} aria-hidden="true">
          <span className="qty-n">{n}</span>
        </span>
      )}
    </a>
  );
}
