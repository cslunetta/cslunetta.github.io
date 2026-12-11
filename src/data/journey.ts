// Career journey for the interactive timeline (src/components/Journey.astro).
// Years are decimals so a stop can start mid-year: 2021.6 is about Aug 2021.
export type Stop = {
  id: string;
  lane: 'before' | 'software';
  label: string;
  /** Shorter label for the to-scale desktop view, where some stops are narrow. */
  short?: string;
  org: string;
  dates: string;
  start: number;
  end: number;
  story: string;
};

// The axis starts in 2012 so the recent, shorter stops are wide enough to read;
// the Walmart stop is drawn from the left edge.
export const journeyStart = 2012;
export const journeyEnd = 2027;

export const stops: Stop[] = [
  {
    id: 'walmart',
    lane: 'before',
    label: 'Retail',
    org: 'Walmart',
    dates: 'Sep 2006 – Jan 2015',
    start: 2012,
    end: 2015.05,
    story:
      'Started in electronics sales and customer service, then became Entertainment Zone Merchandise Supervisor: hiring, training and coaching associates and running inventory.',
  },
  {
    id: 'prg',
    lane: 'before',
    label: 'Logistics',
    org: 'Production Resource Group',
    dates: 'Dec 2014 – Jun 2021',
    start: 2015.05,
    end: 2021.45,
    story:
      'Shipping Manager, then National Logistics Coordinator: ran a national shipping hub with 10–15 people, built Excel cost reports, and helped test the dispatch tracking software.',
  },
  {
    id: 'nss',
    lane: 'software',
    label: 'Bootcamp',
    short: 'NSS',
    org: 'Nashville Software School',
    dates: 'Nov 2020 – Jul 2021',
    start: 2020.85,
    end: 2021.55,
    story:
      'Six-month full-time bootcamp in JavaScript, React, C# and .NET, built fully remote across six team sprints. Stayed on briefly as a teaching assistant.',
  },
  {
    id: 'insight',
    lane: 'software',
    label: 'Consulting',
    org: 'Insight',
    dates: 'Aug 2021 – May 2025',
    start: 2021.6,
    end: 2025.4,
    story:
      'Associate Software Engineer, then Software Engineering Consultant: Blazor, ASP.NET Core and Azure apps for clients in healthcare, finance, construction and hospitality, plus informal team lead.',
  },
  {
    id: 'idr',
    lane: 'software',
    label: 'Contract',
    short: 'IDR',
    org: 'IDR, Inc.',
    dates: 'Jul 2025 – Nov 2025',
    start: 2025.5,
    end: 2025.85,
    story: 'Contract full-stack .NET and Blazor work placed at Metro Nashville Public Schools, which led to a full-time role.',
  },
  {
    id: 'mnps',
    lane: 'software',
    label: 'Today',
    org: 'Metro Nashville Public Schools',
    dates: 'Nov 2025 – Present',
    start: 2025.85,
    end: 2027,
    story: 'Full-stack developer building .NET and Blazor applications for the district.',
  },
];
