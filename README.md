# cslunetta.github.io

[![Deploy to GitHub Pages](https://github.com/cslunetta/cslunetta.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/cslunetta/cslunetta.github.io/actions/workflows/deploy.yml)

Personal portfolio of Christopher Lunetta, built with [Astro](https://astro.build) and TypeScript.
Astro prerenders every page to plain HTML at build time, so the published site is static files with
almost no JavaScript.

## Getting started

Requires Node.js 22 (see `.nvmrc`).

```sh
npm ci          # restore packages from package-lock.json (like `dotnet restore`)
npm run dev     # local dev server with hot reload at http://localhost:4321
```

| Command           | What it does                                      | .NET equivalent                     |
| ----------------- | ------------------------------------------------- | ----------------------------------- |
| `npm run dev`     | Dev server with hot reload                        | `dotnet watch`                      |
| `npm run check`   | Type-checks `.astro` and `.ts` files              | `dotnet build` (compile errors)     |
| `npm run build`   | Writes the static site to `dist/`                 | `dotnet publish`                    |
| `npm run preview` | Serves `dist/` locally to check the real output   | Running the published output        |

## Where things live

```text
src/
  content/
    experience/      One Markdown file per job (the Experience section)
    caseStudies/     One Markdown file per case study (/work/<file-name>/)
  content.config.ts  Schemas for the content above (like a C# model with data annotations)
  data/
    site.ts          Name, headline, links, resume path (like appsettings.json)
    skills.ts        The grouped skills list
  layouts/
    BaseLayout.astro The shared page shell (like _Layout.cshtml)
  components/        One component per section (like Razor components)
  pages/             File-based routes: index.astro is "/", work/[slug].astro is each case study
  styles/
    tokens.css       Colors, type, spacing and the dark theme
    global.css       Base element styles and shared classes
public/              Copied as-is: resume PDF, favicon, share image, robots.txt
```

Component styles in `<style>` blocks are scoped to that component, the same idea as Blazor CSS isolation.

### Common edits

- **Add a case study:** copy a file in `src/content/caseStudies/`, change the front matter and text.
  Set `draft: true` to keep it out of the published site while you work on it.
- **Update a job:** edit the file in `src/content/experience/`. A missing or mistyped field fails the build
  with a message naming the file.
- **Replace the resume:** overwrite `public/christopher-lunetta-resume.pdf` and update `resumeUpdated` in `src/data/site.ts`.

## Deployment

`.github/workflows/deploy.yml` builds and publishes to GitHub Pages on every push to `main`.
One-time setup at cutover: **Settings > Pages > Source > GitHub Actions**.

Pull requests run `.github/workflows/ci.yml` (type check and build), like a build validation policy in Azure DevOps.
