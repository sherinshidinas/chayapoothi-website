import type { StallEvent } from './types';

import stallEvening from '../assets/stall/stall-evening.webp';
import teamServing from '../assets/stall/team-serving.webp';
import stallNight from '../assets/stall/stall-night.webp';
import stallDay from '../assets/stall/stall-day.webp';

/**
 * Events. Add an event by copying an entry.
 *
 * TEMPORARY: both entries below are samples. Their dates are not verified
 * (datesConfirmed: false), so the site labels them "Sample date, to be
 * confirmed", or hides the dates once business.showSampleDates is false.
 * Which photos belong to which event is also still to be checked.
 */
export const events: StallEvent[] = [
  {
    slug: 'all-things-bright',
    name: 'All Things Bright',
    venue: null,
    city: 'Kochi',
    region: 'Kerala',
    startDate: '2026-12-01',
    endDate: '2026-12-03',
    hours: null,
    datesConfirmed: false,
    category: 'Flea Market',
    description: null,
    photos: [
      { src: stallEvening, alt: 'A customer at the Chayapoothi stall in the evening' },
      { src: teamServing, alt: 'Two of the team serving at the counter' },
      { src: stallNight, alt: 'People gathered around the stall at night' },
      { src: stallDay, alt: 'Our stall with visitors during the day' },
    ],
    directionsUrl: null,
    preOrders: false,
    stallCollection: false,
    status: 'past',
    contentStatus: 'temporary',
  },
  {
    slug: 'sanskara-school',
    name: 'Sanskara School',
    venue: null,
    city: 'Kochi',
    region: 'Kerala',
    startDate: '2026-12-20',
    endDate: null,
    hours: null,
    datesConfirmed: false,
    category: 'School Event',
    description: null,
    photos: [],
    directionsUrl: null,
    preOrders: false,
    stallCollection: false,
    status: 'past',
    contentStatus: 'temporary',
  },
];
