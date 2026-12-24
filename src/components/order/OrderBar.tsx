import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { $cart, itemsLabel, useItemCount } from '../../stores/order';
import { menuIndex } from '../../data/menu';

/**
 * Order feedback outside the order page.
 * - Toast: when something is added, a small note confirms it ("Cutlet added")
 *   with a link to the order. Disappears on its own.
 * - Phone only: a compact "Order" pill in the corner while the order has items.
 *   It tucks away while scrolling down (so it never sits on content you are
 *   reading), comes back when you stop or scroll up, and hides over the footer.
 * On larger screens the header "Your order" pill does this job.
 */
export default function OrderBar() {
  const n = useItemCount();
  const [toast, setToast] = useState<{ name: string; key: number } | null>(null);
  const [tucked, setTucked] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  // Toast on every increase of any item.
  useEffect(() => {
    let prev = { ...$cart.get() };
    const unbind = $cart.listen((cart) => {
      const added = Object.keys(cart).find((id) => (cart[id] ?? 0) > (prev[id] ?? 0));
      prev = { ...cart };
      if (!added) return;
      const name = menuIndex.find((m) => m.id === added)?.name ?? 'Item';
      setToast({ name, key: Date.now() });
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setToast(null), 2800);
    });
    return () => {
      unbind();
      window.clearTimeout(timer.current);
    };
  }, []);

  // Phone pill: tuck while scrolling down, return after a pause or on scrolling up.
  useEffect(() => {
    let lastY = window.scrollY;
    let idle: number | undefined;
    let overFooter = false;
    const footer = document.querySelector('footer');
    const io = footer
      ? new IntersectionObserver(([e]) => {
          overFooter = e!.isIntersecting;
          setTucked(overFooter);
        })
      : null;
    if (footer && io) io.observe(footer);
    const onScroll = () => {
      const y = window.scrollY;
      if (y > lastY + 6) setTucked(true);
      else if (y < lastY - 6 && !overFooter) setTucked(false);
      lastY = y;
      window.clearTimeout(idle);
      idle = window.setTimeout(() => !overFooter && setTucked(false), 700);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(idle);
      io?.disconnect();
    };
  }, []);

  return (
    <>
      <div aria-live="polite" className="visually-hidden">{toast ? `${toast.name} added. ${itemsLabel(n)} in your order.` : ''}</div>
      {toast && (
        <div className="order-toast" key={toast.key} aria-hidden="true">
          <span className="order-toast__tick">
            <Check size={14} strokeWidth={2.5} />
          </span>
          <span className="order-toast__text">
            <strong>{toast.name}</strong> added
          </span>
          <a href="/order/" tabIndex={-1}>
            View order
          </a>
        </div>
      )}
      {n > 0 && (
        <a href="/order/" className={tucked ? 'order-fab is-tucked' : 'order-fab'} aria-label={`View your order, ${itemsLabel(n)}`}>
          Order
          <span className="order-fab__count">
            <span className="qty-n" key={n}>{n}</span>
          </span>
          <ArrowRight size={16} strokeWidth={2} aria-hidden="true" style={{ marginRight: 6 }} />
        </a>
      )}
    </>
  );
}
