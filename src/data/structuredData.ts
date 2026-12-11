// schema.org "Person" data so search engines understand who the site is about.
import { site } from './site';

export const person = (base: URL | undefined) => ({
  '@type': 'Person',
  name: site.name,
  jobTitle: site.headline,
  url: base?.href,
  image: base ? new URL('/og/home.png', base).href : undefined,
  sameAs: [site.linkedin, site.github],
  worksFor: { '@type': 'Organization', name: 'Metro Nashville Public Schools' },
  alumniOf: [
    { '@type': 'EducationalOrganization', name: 'Nashville Software School' },
    { '@type': 'CollegeOrUniversity', name: 'Catawba College' },
  ],
  address: { '@type': 'PostalAddress', addressLocality: 'Nashville', addressRegion: 'TN', addressCountry: 'US' },
  knowsAbout: ['C#', '.NET', 'ASP.NET Core', 'Blazor', 'Azure', 'SQL Server', 'React'],
});
