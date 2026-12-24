import { useEffect, useState } from 'react';
import { itemsLabel, useItemCount } from '../../stores/order';

interface Props {
  /** On the homepage the phone bar also offers Pre-order and Invite us, after the hero. */
  home?: boolean;
}

/**
 * Phone: a bar fixed to the bottom of the screen.
 * Tablet and desktop: a floating "View your order" pill.
 * Not used on the order page itself.
 */
export default function OrderBar({ home = false }: Props) {
  const n = useItemCount();
  const [pastHero, setPastHero] = useState(!home);

  useEffect(() => {
    if (!home) return;
    const hero = document.getElementById('hero');
    if (!hero) return setPastHero(true);
    const io = new IntersectionObserver(([e]) => setPastHero(!e!.isIntersecting), { threshold: 0 });
    io.observe(hero);
    return () => io.disconnect();
  }, [home]);

  const showPhone = n > 0 || (home && pastHero);
  const label = itemsLabel(n);

  return (
    <>
      {showPhone && (
        <div className="order-bar" data-visible={pastHero || n > 0 ? 'true' : 'false'}>
          {n > 0 ? (
            <a href="/order/" className="order-bar__view">
              <span>View your order</span>
              <span className="qty-n" key={n}>{label}</span>
            </a>
          ) : (
            <>
              <a href="/snacks/" className="btn btn--milktea">Pre-order</a>
              <a href="/invite/" className="btn btn--outline">Invite us</a>
            </>
          )}
        </div>
      )}
      {n > 0 && (
        <a href="/order/" className="order-float">
          View your order, <span className="qty-n" key={n}>{label}</span>
        </a>
      )}
    </>
  );
}
