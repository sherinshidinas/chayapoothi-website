import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { article } from '../../lib/text';
import { enquiryMessage, validateEnquiry, waLink, type Enquiry, type EnquiryErrors } from '../../lib/whatsapp';
import Picker from '../ui/Picker';
import DateField from '../ui/DateField';
import './invite-form.css';

interface Props {
  eventTypes: string[];
  audienceSizes: string[];
  sendNote: string;
  whatsappDisplay: string;
}

type TextKey = 'org' | 'eventName' | 'place' | 'date';
const ORDER: TextKey[] = ['org', 'eventName', 'place', 'date'];
const LABEL: Record<TextKey, string> = { org: 'Organiser', eventName: 'Event name', place: 'Venue and city', date: 'Date' };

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
  const summary = useRef<HTMLDivElement>(null);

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

  const setValue = (k: keyof Enquiry, v: string) => {
    setQ((cur) => ({ ...cur, [k]: v }));
    setCopied('idle');
  };
  const errors: EnquiryErrors = validateEnquiry(q);
  const missing = ORDER.filter((k) => errors[k]);
  const ok = missing.length === 0;
  const err = (k: TextKey) => (tried ? errors[k] : undefined);
  const message = enquiryMessage(q);
  const link = waLink(message);

  function onSend(e: { preventDefault(): void }) {
    if (!ok) {
      e.preventDefault();
      setTried(true);
      setOpened(false);
      // Move to the summary so screen readers hear what is missing; it links to each field.
      requestAnimationFrame(() => summary.current?.focus());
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

  const field = (k: TextKey, placeholder: string, max: number) => {
    const shared = {
      id: `v-${k}`,
      placeholder,
      maxLength: max,
      autoComplete: 'off',
      'aria-invalid': !!err(k) || undefined,
      'aria-describedby': err(k) ? `v-${k}-err` : undefined,
    };
    return k === 'date' ? (
      <DateField {...shared} value={q.date} onChange={(v) => setValue('date', v)} notPast className="letter__field" />
    ) : (
      <input {...shared} type="text" className="letter__field" value={q[k]} onChange={(e) => setValue(k, e.target.value)} />
    );
  };
  const errorText = (k: TextKey) =>
    err(k) ? <p id={`v-${k}-err`} className="letter__error">{err(k)}</p> : null;

  return (
    <div className="enquiry">
      <form className="letter" onSubmit={(e) => e.preventDefault()} noValidate aria-labelledby="letter-title">
        <h2 id="letter-title" className="visually-hidden">Tell us about your event</h2>

        {tried && !ok && (
          <div ref={summary} className="letter__summary" role="alert" tabIndex={-1}>
            <p>Almost there. Please add:</p>
            <ul>
              {missing.map((k) => (
                <li key={k}><a href={`#v-${k}`} onClick={(e) => { e.preventDefault(); document.getElementById(`v-${k}`)?.focus(); }}>{LABEL[k]}</a></li>
              ))}
            </ul>
          </div>
        )}

        <div className={`letter__line${err('org') ? ' is-invalid' : ''}`}>
          <label htmlFor="v-org">Hello, we are</label>
          {field('org', 'organiser or company', 80)}
          {errorText('org')}
        </div>
        <div className="letter__line">
          <label id="v-type-label" htmlFor="v-type">and we’re planning {article(q.type)}</label>
          <Picker id="v-type" labelId="v-type-label" value={q.type} options={eventTypes} onChange={(v) => setValue('type', v)} className="letter__field" />
        </div>
        <div className={`letter__line${err('eventName') ? ' is-invalid' : ''}`}>
          <label htmlFor="v-eventName">called</label>
          {field('eventName', 'event name', 80)}
          {errorText('eventName')}
        </div>
        <div className={`letter__line${err('place') ? ' is-invalid' : ''}`}>
          <label htmlFor="v-place">at</label>
          {field('place', 'venue and city', 80)}
          {errorText('place')}
        </div>
        <div className={`letter__line${err('date') ? ' is-invalid' : ''}`}>
          <label htmlFor="v-date">on</label>
          {field('date', 'a date, or to be decided', 40)}
          {errorText('date')}
        </div>
        <div className="letter__line">
          <label id="v-audience-label" htmlFor="v-audience">Expected audience:</label>
          <Picker id="v-audience" labelId="v-audience-label" value={q.audience} options={audienceSizes} onChange={(v) => setValue('audience', v)} className="letter__field" />
        </div>
        <div className="letter__needs">
          <label htmlFor="v-needs">Anything else we should know? <span>Optional</span></label>
          <textarea id="v-needs" rows={3} maxLength={500} value={q.needs} onChange={(e) => setValue('needs', e.target.value)} placeholder="Stall size, timings, power, anything" />
          <span className="letter__count" aria-hidden="true">{q.needs.length}/500</span>
        </div>
      </form>

      <aside className="enquiry__card on-dark" aria-labelledby="msg-title">
        <div className="enquiry__top">
          <span className="enquiry__avatar" aria-hidden="true">C</span>
          <div>
            <h2 id="msg-title" className="enquiry__to">Your message to Chayapoothi</h2>
            <p className="enquiry__num">WhatsApp {whatsappDisplay}</p>
          </div>
        </div>
        <div className="enquiry__chat">
          <div className="enquiry__msg" aria-live="polite">
            {message.split('\n\n').map((para, i) => (
              <p key={i}>
                {para.split('\n').map((line, j, arr) => (
                  <span key={j}>{line}{j < arr.length - 1 && <br />}</span>
                ))}
              </p>
            ))}
          </div>
        </div>
        <div className="enquiry__foot">
          <a
            href={link} target="_blank" rel="noopener"
            className={`btn btn--accent btn--block enquiry__send${ok ? '' : ' is-waiting'}`}
            onClick={onSend} aria-describedby="send-state"
          >
            Send on WhatsApp <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <p id="send-state" className="enquiry__state">
            {ok ? 'Ready to send.' : `${4 - missing.length} of 4 details added.`}
          </p>
          {opened ? (
            <div className="enquiry__after" role="status">
              <p className="enquiry__ok"><Check size={16} aria-hidden="true" /> WhatsApp should now be open with your message.</p>
              <p>It reaches us only when you press send there. If WhatsApp didn’t open, copy the message and send it to {whatsappDisplay}.</p>
              <button type="button" className="enquiry__copy" onClick={onCopy}>
                <Copy size={16} aria-hidden="true" /> {copied === 'ok' ? 'Copied' : 'Copy the message'}
              </button>
              {copied === 'fail' && <p>Could not copy. Please select the message above and copy it.</p>}
            </div>
          ) : (
            <p className="enquiry__small">{sendNote}</p>
          )}
        </div>
      </aside>
    </div>
  );
}
