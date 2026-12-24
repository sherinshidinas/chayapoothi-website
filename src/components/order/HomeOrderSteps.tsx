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
  stallNote: string;
  stallNoteShort: string;
}

/** The three pre-order steps on the homepage, with a live preview of the message. */
export default function HomeOrderSteps({ items, stallNote, stallNoteShort }: Props) {
  const cart = useCart();
  const requests = useRequests();
  const details = useDetails();
  const lines = cartLines(cart);
  const extra = details.extra.trim();

  return (
    <ol className="steps">
      <li className="steps__one">
        <StepTitle n={1}>Choose your snacks and teas</StepTitle>
        <div className="steps__rows">
          {items.map((it) => (
            <div className="steps__row" key={it.id}>
              <span>{it.name}</span>
              <QtyControl id={it.id} name={it.name} available={it.available} />
            </div>
          ))}
        </div>
        <label htmlFor="home-extra" className="steps__label">
          Want something that isn’t here?
        </label>
        <input
          id="home-extra"
          type="text"
          className="steps__input"
          placeholder="Tell us which snack"
          maxLength={120}
          value={details.extra}
          onChange={(e) => setDetail('extra', e.target.value)}
        />
      </li>

      <li className="steps__two">
        <StepTitle n={2}>Tell us when, and who you are</StepTitle>
        <div className="steps__rows steps__wide">
          <div className="steps__row"><span>Date and time</span><span className="steps__hint">You choose</span></div>
          <div className="steps__row"><span>Name and phone</span><span className="steps__hint">So we can reply</span></div>
          <div className="steps__row"><span>Extra instructions</span><span className="steps__hint">If you have any</span></div>
        </div>
        <p className="steps__note steps__wide">{stallNote}</p>
        <p className="steps__note steps__narrow">{stallNoteShort}</p>
      </li>

      <li className="steps__three">
        <StepTitle n={3}>Check it, then send</StepTitle>
        <div className="steps__card">
          <div aria-live="polite">
            <p>Hello Chayapoothi, I would like to order:</p>
            <p className="steps__lines">
              {lines.length === 0 && requests.length === 0 && !extra ? (
                <span className="steps__empty">[Your snacks and teas]</span>
              ) : (
                <>
                  {lines.map((l) => (
                    <span key={l.id}>{l.qty} {l.name}<br /></span>
                  ))}
                  {requests.map((r, i) => (
                    <span key={i}>Also: {r.qty} {r.text}<br /></span>
                  ))}
                  {extra && <span>Also: {extra}</span>}
                </>
              )}
            </p>
            <p>
              Date: {formatDay(details.date) || '[date]'}
              <br />
              Time: {formatTime(details.time) || '[time]'}
              <br />
              Name: {details.name || '[name]'}
              <br />
              Phone: {details.phone || '[phone]'}
            </p>
            <p>Please confirm my order.</p>
          </div>
          <a href="/order/" className="btn btn--milktea btn--block">
            Add your details and send
          </a>
        </div>
      </li>
    </ol>
  );
}

function StepTitle({ n, children }: { n: number; children: string }) {
  return (
    <div className="steps__title">
      <span className="font-display" aria-hidden="true">{n}</span>
      <h3>
        <span className="visually-hidden">Step {n}: </span>
        {children}
      </h3>
    </div>
  );
}
