import { useEffect, useMemo, useState, type ReactNode } from 'react';
import QtyControl from './QtyControl';
import SnackPlate, { CUT_SIZES, type PlateCut } from './SnackPlate';
import Picker from '../ui/Picker';
import {
  cartLines,
  clearOrder,
  removeRequest,
  setDetail,
  useCart,
  useDetails,
  useRequests,
} from '../../stores/order';
import {
  orderMessage,
  validateOrder,
  waLink,
  type HowOption,
  type OrderErrors,
} from '../../lib/whatsapp';
import type { StallOption } from '../../lib/events';
import './order-flow.css';

interface Pending {
  value: string | null;
  placeholder: string;
}

export interface OrderFlowProps {
  stalls: StallOption[];
  /** Days of notice needed, or null while unknown. */
  noticeDays: number | null;
  noticeText: string;
  hours: { from: string; to: string } | null;
  collection: Pending;
  delivery: Pending;
  whatsappDisplay: string;
  confirmNote: string;
  sendNote: string;
  /** Words and starter snacks for the empty order (an empty plate). */
  empty: EmptyCopy;
  /** Cut-out of every snack that has one, by menu id, for the plate. */
  cuts: Record<string, PlateCut>;
  /** Lead-in for the names of stock pictures on the plate. */
  plateStockLabel: string;
}

export interface EmptyStarter {
  id: string;
  name: string;
  available: boolean;
}

export interface EmptyCopy {
  label: string;
  titleLead: string;
  titleEm: string;
  text: string;
  startWith: string;
  plateNote: string;
  all: string;
  starters: EmptyStarter[];
}

/**
 * Nothing ordered yet: an empty plate. Hovering or focusing a starter snack
 * previews it on the plate; its Add button puts it in the order, and the form
 * takes over. The plate itself is decoration (the starters carry the names).
 */
function EmptyPlate({ empty, cuts }: { empty: EmptyCopy; cuts: Record<string, PlateCut> }) {
  const [preview, setPreview] = useState<string | null>(null);
  const shown = empty.starters.find((s) => s.id === preview);
  return (
    <div className="flow-empty">
      <div className="flow-empty__text">
        <p className="t-label t-accent">{empty.label}</p>
        <h1 className="t-h1">
          {empty.titleLead} <em>{empty.titleEm}</em>
        </h1>
        <p className="t-lead t-soft">{empty.text}</p>
        {empty.starters.length > 0 && (
          <div className="starters">
            <p className="starters__label">{empty.startWith}</p>
            <ul className="starters__list">
              {empty.starters.map((s) => {
                const cut = cuts[s.id];
                return (
                <li
                  key={s.id}
                  className="starter"
                  onMouseEnter={() => setPreview(s.id)}
                  onMouseLeave={() => setPreview(null)}
                  onFocus={() => setPreview(s.id)}
                  onBlur={() => setPreview(null)}
                >
                  <span className="starter__dish">
                    {cut ? (
                      <img src={cut.src} srcSet={cut.srcSet} sizes={CUT_SIZES} width={cut.width} height={cut.height} alt="" loading="lazy" />
                    ) : (
                      <span className="starter__letter" aria-hidden="true">{s.name.charAt(0)}</span>
                    )}
                  </span>
                  <span className="starter__name">{s.name}</span>
                  <span className="starter__tag">{cut?.stock ? 'Stock image' : ''}</span>
                  <QtyControl id={s.id} name={s.name} available={s.available} />
                </li>
                );
              })}
            </ul>
          </div>
        )}
        <a href="/snacks/" className="btn btn--ghost flow-empty__all">{empty.all}</a>
      </div>
      <div className="flow-empty__plate">
        <SnackPlate
          items={shown ? [{ id: shown.id, name: shown.name, qty: 1 }] : []}
          cuts={cuts}
          note={empty.plateNote}
          className="snack-plate--lg"
        />
      </div>
    </div>
  );
}

type Step = 1 | 2 | 3;

const kochiToday = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());

function addDays(iso: string, days: number) {
  const d = new Date(iso + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older browsers: copy from a hidden text area.
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    ta.remove();
    return ok;
  }
}

export default function OrderFlow(props: OrderFlowProps) {
  const cart = useCart();
  const requests = useRequests();
  const details = useDetails();
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState<Step>(1);
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState<'idle' | 'ok' | 'fail'>('idle');
  const [today, setToday] = useState('');
  const [stallSlug, setStallSlug] = useState<string | null>(null);

  // Work out today's date, live stall options and ?stall= in the browser.
  useEffect(() => {
    const t = kochiToday();
    setToday(t);
    const wanted = new URLSearchParams(window.location.search).get('stall');
    const live = props.stalls.filter((s) => s.endDate >= t);
    const pick = live.find((s) => s.slug === wanted) ?? live[0] ?? null;
    setStallSlug(pick?.slug ?? null);
    if (wanted && pick) setDetail('how', 'stall');
    setMounted(true);
  }, [props.stalls]);

  const liveStalls = useMemo(() => props.stalls.filter((s) => !today || s.endDate >= today), [props.stalls, today]);
  const stall = liveStalls.find((s) => s.slug === stallSlug) ?? null;
  const how: HowOption = details.how === 'stall' && !stall ? 'collect' : details.how;

  const lines = cartLines(cart);
  const requestLines = requests.map((r) => ({ qty: r.qty, name: r.text }));
  const hasItems = lines.length > 0 || requests.length > 0 || details.extra.trim() !== '';

  // Earliest date: today plus the notice period. At the stall: the event's own dates.
  const noticeMin = today ? addDays(today, props.noticeDays ?? 0) : '';
  const minDate = how === 'stall' && stall ? (stall.startDate > noticeMin ? stall.startDate : noticeMin) : noticeMin;
  const maxDate = how === 'stall' && stall ? stall.endDate : undefined;

  const errors: OrderErrors = validateOrder(details, { hasItems, minDate: minDate || null });
  if (!errors.date && maxDate && details.date > maxDate) errors.date = 'Choose a date during the event';
  const detailErrors = (['date', 'time', 'name', 'phone'] as const).filter((k) => errors[k]);
  const ok = hasItems && detailErrors.length === 0;
  const show = (k: keyof OrderErrors) => (tried && errors[k] ? errors[k] : undefined);

  const message = orderMessage(lines, requestLines, details, stall ? { name: stall.name, dates: stall.dates } : null);
  const link = waLink(message);

  function goTo(s: Step) {
    setStep(s);
    window.scrollTo({ top: 0 });
  }

  function toCheck() {
    if (detailErrors.length) {
      setTried(true);
      document.getElementById(`o-${detailErrors[0]}`)?.focus();
      return;
    }
    goTo(3);
  }

  function onSend(e: { preventDefault(): void }) {
    if (!ok) {
      e.preventDefault();
      setTried(true);
      if (detailErrors.length) {
        setStep(2);
        document.getElementById(`o-${detailErrors[0]}`)?.focus();
      }
      return;
    }
    // The link opens WhatsApp in a new tab; this page moves to the "did you send?" screen.
    setSent(true);
    window.scrollTo({ top: 0 });
  }

  async function onCopy() {
    setCopied((await copyText(message)) ? 'ok' : 'fail');
  }

  /* ---------------------------------------------------------- states */

  if (!mounted) {
    return (
      <div className="flow flow--loading" aria-busy="true">
        <p>Loading your order…</p>
      </div>
    );
  }

  if (sent) {
    return (
      <div className="flow-sent on-dark">
        <p className="t-label t-accent">Almost done</p>
        <h1 className="t-h1">Did you press send in WhatsApp?</h1>
        <p className="flow-sent__lede">
          If you did, look out for our reply there. Your order is confirmed only after we reply.
        </p>
        <div className="flow-sent__help">
          <p className="flow-sent__q">WhatsApp did not open?</p>
          <a href={link} target="_blank" rel="noopener" className="btn btn--accent btn--block">
            Open WhatsApp again
          </a>
          <button type="button" className="btn btn--ghost btn--block" onClick={onCopy}>
            Copy the message
          </button>
          <p className="flow-sent__to" role="status">
            {copied === 'ok' && 'Message copied. '}
            {copied === 'fail' && 'Could not copy. Please go back and copy the message by hand. '}
            Then send it to {props.whatsappDisplay}
          </p>
          <div className="flow-sent__links">
            <button type="button" className="text-link" onClick={() => setSent(false)}>
              Change something
            </button>
            <a
              href="/"
              className="text-link"
              onClick={() => clearOrder()}
            >
              Back to the homepage
            </a>
          </div>
          <p className="flow-sent__small">Going back to the homepage clears this order from your device.</p>
        </div>
      </div>
    );
  }

  if (!hasItems) {
    return <EmptyPlate empty={props.empty} cuts={props.cuts} />;
  }

  /* ---------------------------------------------------------- the form */

  const stepNames = ['Order', 'Details', 'Send'];
  const stockOnPlate = lines.filter((l) => props.cuts[l.id]?.stock).map((l) => l.name);

  return (
    <div className="flow" data-step={step}>
      <ol className="flow__steps" aria-label="Steps">
        {stepNames.map((name, i) => (
          <li
            key={name}
            aria-current={step === i + 1 ? 'step' : undefined}
            className={step >= i + 1 ? 'is-done' : undefined}
          >
            {i + 1}. {name}
          </li>
        ))}
      </ol>

      <div className="flow__head">
        <p className="kicker flow__eyebrow">Pre-order on WhatsApp</p>
        <h1 className="t-h1">
          <span className="flow__title-1">Your order</span>
          <span className="flow__title-2">Your details</span>
          <span className="flow__title-3">Check and send</span>
        </h1>
        <p>{props.confirmNote}</p>
      </div>

      <div className="flow__cols">
        <div className="flow__main">
          {/* 1. Items */}
          <section className="flow__items" aria-labelledby="o-items-title">
            <div className="flow__num">
              <span className="flow__n" aria-hidden="true">01</span>
              <h2 id="o-items-title" className="t-h3">Your snacks</h2>
            </div>
            <div className="flow__plated">
            <div className="flow__plate">
              <SnackPlate items={lines} cuts={props.cuts} note={props.empty.plateNote} />
              {stockOnPlate.length > 0 && (
                <p className="flow__plate-note">{props.plateStockLabel}: {stockOnPlate.join(', ')}</p>
              )}
            </div>
            <div className="flow__lines">
              {lines.map((l) => (
                <div className="flow__line" key={l.id}>
                  <span className="flow__name">{l.name}</span>
                  <QtyControl id={l.id} name={l.name} />
                </div>
              ))}
              {requests.map((r, i) => (
                <div className="flow__line" key={`r${i}`}>
                  <span>
                    <span className="flow__name">{r.text}</span>
                    <span className="flow__req"> · request, {r.qty}</span>
                  </span>
                  <button type="button" className="flow__remove" onClick={() => removeRequest(i)}>
                    Remove
                  </button>
                </div>
              ))}
            </div>
            </div>
            <a href="/snacks/" className="text-link">+ Add more snacks</a>
            <div className="field">
              <label htmlFor="o-extra">Something not on our menu? (optional)</label>
              <input
                id="o-extra" type="text" maxLength={120} value={details.extra}
                onChange={(e) => setDetail('extra', e.target.value)}
              />
            </div>
          </section>

          {/* 2. Details */}
          <section className="flow__details" aria-labelledby="o-details-title">
            <div className="flow__num">
              <span className="flow__n" aria-hidden="true">02</span>
              <h2 id="o-details-title" className="t-h3">When, how and who</h2>
            </div>


            <div className="field-row">
              <Field id="date" label="Date" error={show('date')}>
                <input
                  id="o-date" type="date" value={details.date} min={minDate || undefined} max={maxDate}
                  aria-invalid={!!show('date')} aria-describedby={show('date') ? 'o-date-err' : undefined}
                  onChange={(e) => setDetail('date', e.target.value)}
                />
              </Field>
              <Field id="time" label="Time" error={show('time')}>
                <input
                  id="o-time" type="time" value={details.time}
                  min={props.hours?.from} max={props.hours?.to}
                  aria-invalid={!!show('time')} aria-describedby={show('time') ? 'o-time-err' : undefined}
                  onChange={(e) => setDetail('time', e.target.value)}
                />
              </Field>
            </div>
            <p className={props.noticeDays === null ? 'flow__notice tbc' : 'flow__notice'}>{props.noticeText}</p>

            <fieldset className="flow__how">
              <legend>How would you like to get it?</legend>
              {stall && (
                <label className="radio">
                  <input type="radio" name="how" checked={how === 'stall'} onChange={() => setDetail('how', 'stall')} />
                  <span>
                    <strong>Collect at the stall</strong>
                    <br />
                    <span className="radio__hint">{stall.name}, {stall.dates}{stall.place ? `, ${stall.place}` : ''}</span>
                  </span>
                </label>
              )}
              {stall && how === 'stall' && liveStalls.length > 1 && (
                <div className="field field--inset">
                  <label id="o-stall-label" htmlFor="o-stall">Which event?</label>
                  <Picker
                    id="o-stall" labelId="o-stall-label" className="flow__picker"
                    value={`${stall.name}, ${stall.dates}`}
                    options={liveStalls.map((s) => `${s.name}, ${s.dates}`)}
                    onChange={(v) => {
                      const hit = liveStalls.find((s) => `${s.name}, ${s.dates}` === v);
                      if (hit) setStallSlug(hit.slug);
                    }}
                  />
                </div>
              )}
              <label className="radio">
                <input type="radio" name="how" checked={how === 'collect'} onChange={() => setDetail('how', 'collect')} />
                <span>
                  <strong>Collection</strong>
                  <br />
                  <Hint p={props.collection} />
                </span>
              </label>
              <label className="radio">
                <input type="radio" name="how" checked={how === 'delivery'} onChange={() => setDetail('how', 'delivery')} />
                <span>
                  <strong>Delivery</strong>
                  <br />
                  <Hint p={props.delivery} />
                </span>
              </label>
            </fieldset>

            <div className="field-row">
              <Field id="name" label="Your name" error={show('name')}>
                <input
                  id="o-name" type="text" autoComplete="name" maxLength={80} value={details.name}
                  aria-invalid={!!show('name')} aria-describedby={show('name') ? 'o-name-err' : undefined}
                  onChange={(e) => setDetail('name', e.target.value)}
                />
              </Field>
              <Field id="phone" label="Your phone number" error={show('phone')}>
                <input
                  id="o-phone" type="tel" autoComplete="tel" inputMode="tel" maxLength={20} value={details.phone}
                  aria-invalid={!!show('phone')} aria-describedby={show('phone') ? 'o-phone-err' : undefined}
                  onChange={(e) => setDetail('phone', e.target.value)}
                />
              </Field>
            </div>
            <div className="field">
              <label htmlFor="o-note">Anything else we should know? (optional)</label>
              <textarea id="o-note" rows={2} maxLength={400} value={details.note} onChange={(e) => setDetail('note', e.target.value)} />
            </div>
            <p className="flow__privacy">
              Your details stay on this device until you close the tab. They are only sent when you press send in WhatsApp.{' '}
              <a href="/privacy/">How we handle your details</a>
            </p>
          </section>
        </div>

        {/* 3. Check and send */}
        <aside className="flow__card on-dark" aria-labelledby="o-send-title">
          <div className="flow__num">
            <span className="flow__n" aria-hidden="true">03</span>
            <h2 id="o-send-title" className="t-h3">Check and send</h2>
          </div>
          <div className="flow__message" aria-live="polite">
            {message.split('\n\n').map((para, i) => (
              <p key={i} className={i === 1 ? 'flow__message-items' : undefined}>
                {para.split('\n').map((line, j, arr) => (
                  <span key={j}>{line}{j < arr.length - 1 && <br />}</span>
                ))}
              </p>
            ))}
          </div>
          <a
            href={link}
            target="_blank"
            rel="noopener"
            className="btn btn--accent btn--block"
            aria-disabled={!ok || undefined}
            onClick={onSend}
          >
            Send on WhatsApp
          </a>
          {tried && !ok && (
            <p role="alert" className="form-error">Please fill in the marked details first.</p>
          )}
          <p className="flow__small">{props.sendNote}</p>
        </aside>
      </div>

      {/* Phone step buttons */}
      <div className="flow__bar">
        {step === 1 && (
          <button type="button" className="btn btn--primary btn--block" onClick={() => goTo(2)}>
            Next: your details
          </button>
        )}
        {step === 2 && (
          <>
            <button type="button" className="btn btn--primary btn--block" onClick={toCheck}>
              Next: check and send
            </button>
            <button type="button" className="text-link" onClick={() => goTo(1)}>
              Back to your order
            </button>
          </>
        )}
        {step === 3 && (
          <button type="button" className="text-link" onClick={() => goTo(2)}>
            Change something
          </button>
        )}
      </div>
    </div>
  );
}

function Hint({ p }: { p: Pending }) {
  return <span className={p.value ? 'radio__hint' : 'radio__hint tbc'}>{p.value ?? p.placeholder}</span>;
}

function Field(props: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div className="field">
      <label htmlFor={`o-${props.id}`}>{props.label}</label>
      {props.children}
      {props.error && (
        <p id={`o-${props.id}-err`} role="alert" className="form-error">{props.error}</p>
      )}
    </div>
  );
}
