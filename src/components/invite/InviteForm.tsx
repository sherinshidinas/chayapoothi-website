import { useEffect, useState } from 'react';
import { article } from '../../lib/text';
import { enquiryMessage, validateEnquiry, waLink, type Enquiry, type EnquiryErrors } from '../../lib/whatsapp';
import './invite-form.css';

interface Props {
  eventTypes: string[];
  audienceSizes: string[];
  sendNote: string;
  whatsappDisplay: string;
}

type Key = keyof Enquiry;

/**
 * The organiser enquiry, written like a letter, with the WhatsApp message beside it.
 * Nothing is stored: the details only leave the page when the organiser presses send in WhatsApp.
 */
export default function InviteForm({ eventTypes, audienceSizes, sendNote, whatsappDisplay }: Props) {
  const [q, setQ] = useState<Enquiry>({
    org: '',
    type: eventTypes[0] ?? '',
    eventName: '',
    place: '',
    date: '',
    audience: audienceSizes[0] ?? '',
    needs: '',
  });
  const [tried, setTried] = useState(false);
  const [opened, setOpened] = useState(false);
  const [copied, setCopied] = useState<'idle' | 'ok' | 'fail'>('idle');

  // Answers carried over from the homepage ("We're planning a … in … on …").
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const type = p.get('type');
    setQ((cur) => ({
      ...cur,
      type: type && eventTypes.includes(type) ? type : cur.type,
      place: (p.get('place') ?? cur.place).slice(0, 80),
      date: (p.get('date') ?? cur.date).slice(0, 40),
    }));
  }, [eventTypes]);

  const set = (k: Key) => (e: { target: { value: string } }) => setQ((cur) => ({ ...cur, [k]: e.target.value }));
  const errors: EnquiryErrors = validateEnquiry(q);
  const ok = Object.keys(errors).length === 0;
  const err = (k: keyof EnquiryErrors) => (tried ? errors[k] : undefined);
  const message = enquiryMessage(q);
  const link = waLink(message);

  function onSend(e: { preventDefault(): void }) {
    if (!ok) {
      e.preventDefault();
      setTried(true);
      const first = (['org', 'eventName', 'place', 'date'] as const).find((k) => errors[k]);
      if (first) document.getElementById(`v-${first}`)?.focus();
      return;
    }
    setOpened(true);
  }

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied('ok');
    } catch {
      setCopied('fail');
    }
  }

  const input = (k: 'org' | 'eventName' | 'place' | 'date', placeholder: string, max: number) => (
    <input
      id={`v-${k}`}
      type="text"
      value={q[k]}
      onChange={set(k)}
      placeholder={placeholder}
      maxLength={max}
      aria-invalid={!!err(k) || undefined}
      aria-describedby={err(k) ? `v-${k}-err` : undefined}
    />
  );
  const errorText = (k: keyof EnquiryErrors) =>
    err(k) ? <p id={`v-${k}-err`} role="alert" className="form-error">{err(k)}</p> : null;

  return (
    <div className="enquiry">
      <form className="letter" onSubmit={(e) => e.preventDefault()} noValidate aria-labelledby="letter-title">
        <h2 id="letter-title" className="letter__title font-display">Tell us about it</h2>
        <div className="letter__line">
          <label htmlFor="v-org">Hello, we are</label>
          {input('org', 'organiser or company', 80)}
          {errorText('org')}
        </div>
        <div className="letter__line">
          <label htmlFor="v-type">and we’re planning {article(q.type)}</label>
          <select id="v-type" value={q.type} onChange={set('type')}>
            {eventTypes.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div className="letter__line">
          <label htmlFor="v-eventName">called</label>
          {input('eventName', 'event name', 80)}
          {errorText('eventName')}
        </div>
        <div className="letter__line">
          <label htmlFor="v-place">at</label>
          {input('place', 'venue and city', 80)}
          {errorText('place')}
        </div>
        <div className="letter__line">
          <label htmlFor="v-date">on</label>
          {input('date', 'date, or to be decided', 40)}
          {errorText('date')}
        </div>
        <div className="letter__line">
          <label htmlFor="v-audience">Expected audience:</label>
          <select id="v-audience" value={q.audience} onChange={set('audience')}>
            {audienceSizes.map((a) => <option key={a} value={a}>{a}</option>)}
          </select>
        </div>
        <div className="letter__needs">
          <label htmlFor="v-needs">Anything else we should know? (optional)</label>
          <textarea id="v-needs" rows={3} maxLength={500} value={q.needs} onChange={set('needs')} />
        </div>
      </form>

      <aside className="enquiry__card on-dark" aria-labelledby="msg-title">
        <h2 id="msg-title" className="font-display">Your message</h2>
        <div className="enquiry__msg" aria-live="polite">
          {message.split('\n\n').map((para, i) => (
            <p key={i}>
              {para.split('\n').map((line, j, arr) => (
                <span key={j}>{line}{j < arr.length - 1 && <br />}</span>
              ))}
            </p>
          ))}
        </div>
        <a href={link} target="_blank" rel="noopener" className="btn btn--milktea btn--block" onClick={onSend} aria-disabled={!ok || undefined}>
          Send on WhatsApp
        </a>
        {tried && !ok && <p role="alert" className="form-error">Please fill in the marked details first.</p>}
        {opened ? (
          <div className="enquiry__after" role="status">
            <p>Did WhatsApp open? Your enquiry reaches us only when you press send there.</p>
            <button type="button" className="text-link" onClick={onCopy}>Copy the message</button>
            {copied === 'ok' && <p>Message copied. Send it to {whatsappDisplay}.</p>}
            {copied === 'fail' && <p>Could not copy. Please select the message above and copy it.</p>}
          </div>
        ) : (
          <p className="enquiry__small">{sendNote}</p>
        )}
      </aside>
    </div>
  );
}
