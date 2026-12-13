# Lokesh Vennapu — personal website

Astro + TypeScript + MDX portfolio site with a soft paper collage aesthetic.

## Local development

```bash
npm install
npm run dev
```

## Where to edit content

- Site identity, resume, skills, education, social links, and photography metadata: `src/data/site.ts`
- Projects: `src/content/projects/*.md`
- Blog posts: `src/content/blog/*.md`
- Placeholder project and blog artwork: `public/media/`
- Site background image: `public/bg-img.avif`
- Final résumé download: replace `public/resume-placeholder.txt` with a PDF and update the link in `src/pages/resume.astro`
- Brand mark: `src/components/Header.astro` and `public/favicon.svg`
- Heading font: bundled Instrument Serif via `@fontsource/instrument-serif`
- Body font: `public/SFUIDisplay-Regular.otf`, sized at `12px`

Project and blog frontmatter is validated by `src/content.config.ts`. Keep the existing fields when replacing placeholder content.

## Build

```bash
npm run build
```
