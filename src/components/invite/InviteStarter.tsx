import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { article } from '../../lib/text';
import Picker from '../ui/Picker';
import DateField from '../ui/DateField';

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
      <input type="hidden" name="type" value={type} />
      <span className="starter__part starter__part--type">
        <label id="home-type-label" htmlFor="home-type">We’re planning {article(type)}</label>
        <Picker
          id="home-type" labelId="home-type-label" value={type} options={eventTypes}
          onChange={setType} className="starter__field starter__type"
        />
      </span>
      <span className="starter__part">
        <label htmlFor="home-place">in</label>
        <input
          id="home-place" name="place" type="text" placeholder="which place" autoComplete="off" maxLength={80}
          className="starter__field starter__place" value={place} onChange={(e) => setPlace(e.target.value)}
        />
      </span>
      <span className="starter__part">
        <label htmlFor="home-date">on</label>
        <DateField
          id="home-date" name="date" placeholder="which date" autoComplete="off" maxLength={40}
          value={date} onChange={setDate} notPast
          className="starter__field starter__date"
        />
      </span>
      <button type="submit" className="btn btn--accent starter__go">
        Continue
        <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
      </button>
    </form>
  );
}
