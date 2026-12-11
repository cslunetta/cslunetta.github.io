// Generates a 1200x630 social preview image for every page at build time
// (e.g. /og/home.png, /og/work/ai-search.png). Used by the Open Graph tags
// in BaseLayout, so LinkedIn and others show a card per page.
import { getCollection } from 'astro:content';
import { OGImageRoute } from 'astro-og-canvas';
import { site } from '../../data/site';

const studies = await getCollection('caseStudies', ({ data }) => import.meta.env.DEV || !data.draft);

const pages: Record<string, { title: string; description: string }> = {
  home: { title: site.name, description: `${site.headline} · C#, .NET, Blazor, Azure` },
  ...Object.fromEntries(
    studies.map((s) => [`work/${s.id}`, { title: s.data.title, description: `Case study · ${s.data.context}` }]),
  ),
};

export const { getStaticPaths, GET } = await OGImageRoute({
  pages,
  getImageOptions: (_path, page: (typeof pages)[string]) => ({
    title: page.title,
    description: page.description,
    logo: { path: './src/assets/og-logo.png', size: [120] },
    bgGradient: [
      [8, 82, 76],
      [13, 20, 19],
    ],
    border: { color: [95, 211, 196], width: 14, side: 'inline-start' },
    padding: 70,
    fonts: ['./node_modules/@fontsource/inter/files/inter-latin-700-normal.woff', './node_modules/@fontsource/inter/files/inter-latin-400-normal.woff'],
    font: {
      title: { families: ['Inter'], weight: 'Bold', size: 64, lineHeight: 1.1, color: [255, 255, 255] },
      description: { families: ['Inter'], weight: 'Normal', size: 34, lineHeight: 1.4, color: [190, 230, 224] },
    },
  }),
});
