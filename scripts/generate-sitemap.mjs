import { writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, API_BASE, businessPath } from '../src/data/site.mjs';
import { COLLECTIONS, MORE, collectionPath } from '../src/data/collections.mjs';
import { publishedPosts, publishedTerms, postPath, termPath } from '../src/data/content.mjs';
import { profileFor } from '../src/businesses/index.mjs';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');

let businesses = [];
try {
  // Private case studies are readable by link only and carry noindex, so they
  // stay out of the sitemap (Business.isPrivate).
  businesses = ((await (await fetch(`${process.env.WHM_API_BASE ?? API_BASE}/v1/businesses?limit=100`)).json()).businesses ?? [])
    .filter((b) => !b.isPrivate);
} catch {
  console.warn('sitemap: API unreachable — static routes only');
}

const urls = [
  { loc: `${SITE}/`, priority: '1.0' },
  ...COLLECTIONS.map((c) => ({ loc: `${SITE}${collectionPath(c.slug)}`, priority: '0.9' })),
  { loc: `${SITE}${collectionPath(MORE.slug)}`, priority: '0.6' },
  { loc: `${SITE}/how-we-research/`, priority: '0.6' },
  // Drafts never enter the sitemap — submitting an empty URL to Google is
  // actively worse than not submitting it.
  ...(publishedPosts().length ? [{ loc: `${SITE}/blog/`, priority: '0.7' }] : []),
  ...publishedPosts().map((p) => ({ loc: `${SITE}${postPath(p.slug)}`, priority: '0.7' })),
  ...(publishedTerms().length ? [{ loc: `${SITE}/glossary/`, priority: '0.5' }] : []),
  ...publishedTerms().map((x) => ({ loc: `${SITE}${termPath(x.slug)}`, priority: '0.4' })),
  { loc: `${SITE}/business-attributes/`, priority: '0.6' },
  { loc: `${SITE}/tools/amazon-fba-calculator/`, priority: '0.8' },
  { loc: `${SITE}/tools/roas-calculator/`, priority: '0.8' },
  { loc: `${SITE}/tools/kdp-royalty-calculator/`, priority: '0.8' },
  { loc: `${SITE}/tools/tariff-calculator/`, priority: '0.8' },
  { loc: `${SITE}/tools/landed-cost-calculator/`, priority: '0.8' },
  { loc: `${SITE}/tools/amazon-sales-estimator/`, priority: '0.8' },
  { loc: `${SITE}/tools/amazon-seller-revenue-calculator/`, priority: '0.8' },
  { loc: `${SITE}/about/`, priority: '0.5' },
  { loc: `${SITE}/privacy/`, priority: '0.2' },
  { loc: `${SITE}/terms/`, priority: '0.2' },
  ...businesses.flatMap((b) => {
    const lastmod = b.publishedAt ? String(b.publishedAt).slice(0, 10) : undefined;
    /* A paginated profile is one URL per section, so every one of them is
       listed. Left out, the sections are real pages the sitemap denies exist —
       and the overview alone no longer contains their copy to be found by. */
    const sections = (profileFor(b.slug)?.blocks ?? []).filter((blk) => blk.type === 'section');
    return [
      { loc: `${SITE}${businessPath(b.slug)}`, priority: '0.8', lastmod },
      ...sections.map((sec) => ({
        loc: `${SITE}${businessPath(b.slug)}${sec.id}/`,
        priority: '0.7',
        lastmod,
      })),
    ];
  }),
];

writeFileSync(join(dist, 'sitemap.xml'),
`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}<priority>${u.priority}</priority></url>`).join('\n')}
</urlset>
`);

writeFileSync(join(dist, 'robots.txt'), `User-agent: *
Allow: /

Sitemap: ${SITE}/sitemap.xml
`);

console.log(`sitemap: ${urls.length} urls`);
