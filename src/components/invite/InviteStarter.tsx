import { useState } from 'react';
import { article } from '../../lib/text';

interface Props {
  eventTypes: string[];
}

/**
 * "We're planning a [type] in [place] on [date]" on the homepage.
 * Continue opens the invite page with these answers filled in.
 */
export default function InviteStarter({ eventTypes }: Props) {
  const [type, setType] = useState(eventTypes[0] ?? '');
  const [place, setPlace] = useState('');
  const [date, setDate] = useState('');

  function submit(e: { preventDefault(): void }) {
    e.preventDefault();
    const q = new URLSearchParams({ type });
    if (place.trim()) q.set('place', place.trim());
    if (date.trim()) q.set('date', date.trim());
    window.location.href = `/invite/?${q.toString()}#enquiry`;
  }

  return (
    <form className="starter" onSubmit={submit} action="/invite/" method="get">
      <span className="starter__part starter__part--type">
        <label htmlFor="home-type">We’re planning {article(type)}</label>
        <select id="home-type" name="type" value={type} onChange={(e) => setType(e.target.value)}>
          {eventTypes.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </span>
      <span className="starter__part">
        <label htmlFor="home-place">in</label>
        <input
          id="home-place" name="place" type="text" placeholder="place" autoComplete="off" maxLength={80}
          value={place} onChange={(e) => setPlace(e.target.value)}
        />
      </span>
      <span className="starter__part">
        <label htmlFor="home-date">on</label>
        <input
          id="home-date" name="date" type="text" placeholder="date" autoComplete="off" maxLength={40}
          value={date} onChange={(e) => setDate(e.target.value)}
        />
      </span>
      <button type="submit" className="btn btn--board starter__go">Continue</button>
    </form>
  );
}
