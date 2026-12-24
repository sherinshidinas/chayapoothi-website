import { ArrowRight } from 'lucide-react';
import QtyControl from './QtyControl';
import { cartLines, setDetail, useCart, useDetails, useRequests } from '../../stores/order';
import { formatDay, formatTime } from '../../lib/whatsapp';

interface Item {
  id: string;
  name: string;
  available: boolean;
}

interface Props {
  items: Item[];
  /** "+91 85904 40089", shown on the message slip. */
  whatsappDisplay: string;
}

/**
 * Homepage pre-order slip: a live preview of the WhatsApp message, with a few
 * quick-add items and a box for something that is not on the menu.
 */
export default function HomeOrderSteps({ items, whatsappDisplay }: Props) {
  const cart = useCart();
  const requests = useRequests();
  const details = useDetails();
  const lines = cartLines(cart);
  const extra = details.extra.trim();
  const empty = lines.length === 0 && requests.length === 0 && !extra;

  return (
    <div className="slip">
      <div className="slip__head">
        <span className="slip__avatar" aria-hidden="true">C</span>
        <div>
          <p className="slip__to">Chayapoothi</p>
          <p className="slip__num">WhatsApp {whatsappDisplay}</p>
        </div>
      </div>

      <div className="slip__chat">
        <div className="slip__bubble" aria-live="polite">
          <p className="visually-hidden">Preview of your WhatsApp message:</p>
          <p>Hello Chayapoothi, I would like to order:</p>
          <p className="slip__lines">
            {empty ? (
              <span className="slip__empty">Your snacks and teas appear here</span>
            ) : (
              <>
                {lines.map((l) => (
                  <span key={l.id}>
                    {l.qty} {l.name}
                    <br />
                  </span>
                ))}
                {requests.map((r, i) => (
                  <span key={i}>
                    Also: {r.qty} {r.text}
                    <br />
                  </span>
                ))}
                {extra && <span>Also: {extra}</span>}
              </>
            )}
          </p>
          <p className="slip__meta">
            Date: {formatDay(details.date) || '…'}
            <br />
            Time: {formatTime(details.time) || '…'}
            <br />
            Name: {details.name || '…'}
          </p>
          <p>Please confirm my order.</p>
        </div>
      </div>

      <div className="slip__add">
        <p className="t-label">Quick add</p>
        <ul>
          {items.map((it) => (
            <li key={it.id}>
              <span>{it.name}</span>
              <QtyControl id={it.id} name={it.name} available={it.available} tone="dark" />
            </li>
          ))}
        </ul>
        <label htmlFor="home-extra" className="slip__label">
          Something not on the menu?
        </label>
        <input
          id="home-extra"
          type="text"
          className="slip__input"
          placeholder="Tell us which snack"
          maxLength={120}
          value={details.extra}
          onChange={(e) => setDetail('extra', e.target.value)}
        />
      </div>

      <a href="/order/" className="btn btn--accent btn--block slip__go">
        Continue to your details
        <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
      </a>
    </div>
  );
}
