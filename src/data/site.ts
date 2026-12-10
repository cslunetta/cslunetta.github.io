// Site-wide settings in one place, like appsettings.json for the site.
export const site = {
  name: 'Christopher Lunetta',
  // One headline used everywhere: page title, hero and Open Graph (#51).
  // TODO(Chris): confirm the final wording.
  headline: 'Full Stack Software Engineer',
  tagline:
    'I build cloud-native web apps with C#, .NET, Blazor and Azure, and I help the teams around me do their best work.',
  description:
    'Christopher Lunetta is a full stack software engineer in Nashville building cloud-native applications with C#, .NET, Blazor, Azure and React.',
  location: 'Nashville, Tennessee',
  email: 'cslunetta@outlook.com',
  github: 'https://github.com/cslunetta',
  linkedin: 'https://www.linkedin.com/in/christopher-lunetta/',
  resume: '/christopher-lunetta-resume.pdf',
  resumeUpdated: 'May 2025',
};

export const nav = [
  { href: '/#about', label: 'About' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#work', label: 'Work' },
  { href: '/#contact', label: 'Contact' },
];
