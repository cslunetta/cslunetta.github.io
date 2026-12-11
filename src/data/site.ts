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
  // Contact form (Formspree). Paste the ID from your form's endpoint,
  // e.g. https://formspree.io/f/xyzabcd -> 'xyzabcd'.
  // TODO(Chris): create the form at formspree.io and paste its ID here.
  formspreeId: '',
  // Analytics (Umami Cloud). The Website ID from Umami's tracking code
  // (a GUID like 'a1b2c3d4-...'). Leave empty to turn analytics off.
  // TODO(Chris): add the site at cloud.umami.is and paste its Website ID here.
  umamiWebsiteId: '',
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
