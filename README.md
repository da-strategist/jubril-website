# jubril-website

Personal website of Jubril Olalekan: healthcare data, revenue cycle and clinical coding.
Next.js 16 (App Router, Cache Components), TypeScript, Tailwind CSS v4. Every page is prerendered as static HTML.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Where things live

| What | Where |
|---|---|
| Name, email, links, CV path | `src/lib/site.ts` |
| Projects (home + /work + case studies) | `src/lib/projects.ts` |
| Career phases (home strip + /about) | `src/lib/journey.ts`, copy in `src/app/about/page.tsx` |
| Articles | `content/insights/*.md` |
| Images | `public/images/` |
| Design tokens (VeriClaim palette) | `src/app/globals.css` |

## Publishing an article

1. Add `content/insights/<slug>.md` with frontmatter: `title`, `summary`, `date` (YYYY-MM-DD), `category` (one of the topics in `src/lib/insights.ts`), `tags`, `status`, and optionally `subtitle`, `cover`, `readingMinutes`.
2. Set `status: review` while drafting. Review drafts show locally and on Vercel preview deployments, marked "not public", and are never indexed.
3. Change it to `status: published` only once it's approved. Production shows `published` only.
4. `draft` and `archived` never show anywhere.

## SEO

Per-page titles, descriptions and canonical URLs; Person, WebSite, BlogPosting and BreadcrumbList JSON-LD;
`/sitemap.xml`, `/robots.txt` (previews are noindex), `/rss.xml`, and a generated Open Graph image.
Set `NEXT_PUBLIC_SITE_URL` once there's a custom domain; on Vercel it falls back to the production URL.
