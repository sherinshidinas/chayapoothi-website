import { useRef, type InputHTMLAttributes } from 'react';
import './fields.css';

interface Props extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'> {
  id: string;
  value: string;
  onChange: (value: string) => void;
  /** Calendar offers today onwards only. Set when it opens, so the server-built HTML stays the same. */
  notPast?: boolean;
}

const FMT = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/**
 * A date that can be typed freely ("10 Jan", "mid-March", "not fixed yet")
 * or picked from the calendar button. Organisers often don't have a fixed date,
 * so the text stays editable; the calendar just fills it in neatly.
 */
export default function DateField({ id, value, onChange, notPast, className, ...rest }: Props) {
  const cal = useRef<HTMLInputElement>(null);

  function openCalendar() {
    const el = cal.current;
    if (!el) return;
    if (notPast) {
      const d = new Date();
      el.min = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    }
    try {
      el.showPicker();
    } catch {
      el.focus();
      el.click();
    }
  }

  return (
    <span className={`datefield${className ? ` ${className}` : ''}`}>
      <input id={id} type="text" value={value} onChange={(e) => onChange(e.target.value)} {...rest} />
      <button type="button" className="datefield__cal" onClick={openCalendar} aria-label="Choose a date from a calendar">
        <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
          <rect x="2.5" y="4" width="15" height="13.5" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <path d="M2.5 8.5h15M6.5 2v4M13.5 2v4" fill="none" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      </button>
      <input
        ref={cal}
        type="date"
        className="datefield__native"
        tabIndex={-1}
        aria-hidden="true"
        onChange={(e) => {
          const v = e.target.value;
          if (v) onChange(FMT.format(new Date(v + 'T00:00:00Z')));
        }}
      />
    </span>
  );
}
