import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import './fields.css';

interface Props {
  /** id given to the button, so a <label htmlFor> can point at it. */
  id: string;
  /** id of the visible label, read out with the value. */
  labelId: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
  /** Extra class for sizing in its context. */
  className?: string;
}

/**
 * A select that matches the site: a "select-only combobox" (WAI-ARIA pattern).
 * Focus stays on the button; arrow keys, Home/End, Enter, Space, Escape, Tab and
 * type-to-find all work as in a native select.
 */
export default function Picker({ id, labelId, value, options, onChange, className }: Props) {
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(Math.max(0, options.indexOf(value)));
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: '', at: 0 });

  // Close when clicking outside.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open]);

  // Keep the highlighted option in view.
  useEffect(() => {
    if (!open) return;
    list.current?.querySelector<HTMLElement>(`[data-i="${active}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [open, active]);

  const openAt = (i = options.indexOf(value)) => {
    setActive(Math.max(0, i));
    setOpen(true);
  };
  const choose = (i: number) => {
    const v = options[i];
    if (v !== undefined) onChange(v);
    setOpen(false);
  };

  function onKey(e: KeyboardEvent<HTMLButtonElement>) {
    const last = options.length - 1;
    const k = e.key;
    if (!open) {
      if (k === 'ArrowDown' || k === 'ArrowUp' || k === 'Enter' || k === ' ') {
        e.preventDefault();
        openAt();
      } else if (k === 'Home' || k === 'End') {
        e.preventDefault();
        openAt(k === 'Home' ? 0 : last);
      } else if (k.length === 1) {
        findTyped(k, true);
      }
      return;
    }
    if (k === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(last, a + 1)); }
    else if (k === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
    else if (k === 'Home') { e.preventDefault(); setActive(0); }
    else if (k === 'End') { e.preventDefault(); setActive(last); }
    else if (k === 'PageDown') { e.preventDefault(); setActive((a) => Math.min(last, a + 5)); }
    else if (k === 'PageUp') { e.preventDefault(); setActive((a) => Math.max(0, a - 5)); }
    else if (k === 'Enter' || k === ' ') { e.preventDefault(); choose(active); }
    else if (k === 'Escape') { e.preventDefault(); setOpen(false); }
    else if (k === 'Tab') { choose(active); }
    else if (k.length === 1) { findTyped(k, false); }
  }

  // Type-to-find: letters typed within half a second build a search string.
  function findTyped(ch: string, closed: boolean) {
    const now = Date.now();
    const t = typed.current;
    t.text = now - t.at > 500 ? ch.toLowerCase() : t.text + ch.toLowerCase();
    t.at = now;
    const start = closed ? options.indexOf(value) + 1 : active + 1;
    const order = [...options.slice(start), ...options.slice(0, start)];
    const hit = order.find((o) => o.toLowerCase().startsWith(t.text));
    if (hit === undefined) return;
    const i = options.indexOf(hit);
    if (closed) onChange(hit);
    else setActive(i);
  }

  return (
    <div ref={root} className={`picker${open ? ' is-open' : ''}${className ? ` ${className}` : ''}`}>
      <button
        type="button"
        id={id}
        className="picker__button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-labelledby={`${labelId} ${id}`}
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : openAt())}
        onKeyDown={onKey}
      >
        <span className="picker__value">{value}</span>
        <svg className="picker__chev" width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>
      <ul ref={list} id={listId} role="listbox" aria-labelledby={labelId} tabIndex={-1} className="picker__list" hidden={!open}>
        {options.map((o, i) => (
          <li
            key={o}
            id={`${listId}-${i}`}
            data-i={i}
            role="option"
            aria-selected={o === value}
            className={`picker__option${i === active ? ' is-active' : ''}`}
            onPointerEnter={() => setActive(i)}
            onPointerDown={(e) => e.preventDefault()}
            onClick={() => choose(i)}
          >
            <span>{o}</span>
            {o === value && (
              <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
