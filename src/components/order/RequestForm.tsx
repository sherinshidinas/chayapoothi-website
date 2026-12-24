import { useState } from 'react';
import { X } from 'lucide-react';
import { addRequest, removeRequest, useRequests } from '../../stores/order';

/** "Something not on our menu?" Adds a request line to the order. */
export default function RequestForm() {
  const requests = useRequests();
  const [text, setText] = useState('');
  const [qty, setQty] = useState('1');
  const [error, setError] = useState('');

  function submit(e: { preventDefault(): void }) {
    e.preventDefault();
    const n = Number.parseInt(qty, 10);
    if (!text.trim()) return setError('Tell us what you would like');
    if (!Number.isFinite(n) || n < 1) return setError('Enter how many, 1 or more');
    addRequest(text, n);
    setText('');
    setQty('1');
    setError('');
  }

  return (
    <div className="request">
      <form className="request__form" onSubmit={submit} noValidate>
        <div className="request__what">
          <label htmlFor="req-text">What would you like?</label>
          <input
            id="req-text" type="text" maxLength={120} value={text}
            aria-invalid={error && !text.trim() ? true : undefined}
            aria-describedby={error ? 'req-error' : undefined}
            onChange={(e) => setText(e.target.value)}
          />
        </div>
        <div className="request__qty">
          <label htmlFor="req-qty">How many?</label>
          <input
            id="req-qty" type="text" inputMode="numeric" pattern="[0-9]*" maxLength={2} value={qty}
            onChange={(e) => setQty(e.target.value.replace(/\D/g, ''))}
          />
        </div>
        <button type="submit" className="btn btn--board">Add request</button>
      </form>
      {error && (
        <p id="req-error" role="alert" className="form-error">{error}</p>
      )}
      {requests.length > 0 && (
        <ul className="request__list" aria-label="Your requests">
          {requests.map((r, i) => (
            <li key={i}>
              <span>{r.qty} {r.text}</span>
              <button type="button" onClick={() => removeRequest(i)} aria-label={`Remove request: ${r.text}`}>
                <X size={20} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
