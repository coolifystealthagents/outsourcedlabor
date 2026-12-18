import assert from 'node:assert/strict';
import fs from 'node:fs';
import { blogPosts, blogDetails } from '../app/data.ts';

// The September 25 batch was retired by the approved publication prune.
// Retain its manifest as evidence and check that no retired article is published.
const manifest = JSON.parse(fs.readFileSync('.paperclip/daily-content/2026-09-25/blog.json', 'utf8'));
const prerender = JSON.parse(fs.readFileSync('.next/prerender-manifest.json', 'utf8'));
const sitemap = fs.readFileSync('app/sitemap.xml/route.ts', 'utf8');
const article = fs.readFileSync('app/blog/[slug]/page.tsx', 'utf8');
const legacyMetadata = JSON.parse(fs.readFileSync('app/aug19-meta.json', 'utf8'));

assert.equal(manifest.publicationDate, '2026-09-25');
assert.equal(manifest.requiredCount, 12);
assert.equal(manifest.entries.length, 12);
assert.equal(new Set(manifest.entries.map(entry => entry.slug)).size, 12);
assert.match(sitemap, /blogPosts\.map\(post=>`\/blog\/\$\{post\.slug\}`\)/);
assert.match(article, /if \(!post\) notFound\(\)/);
for (const { slug } of manifest.entries) {
  assert.ok(!blogPosts.some(post => post.slug === slug), `${slug} is still listed`);
  assert.ok(!Object.hasOwn(blogDetails, slug), `${slug} still has article data`);
  assert.ok(!Object.hasOwn(legacyMetadata, slug), `${slug} still has legacy sitemap metadata`);
  assert.ok(!Object.hasOwn(prerender.routes, `/blog/${slug}`), `${slug} is still prerendered`);
  assert.ok(!fs.existsSync(`.next/server/app/blog/${slug}.html`), `${slug} still has a built article`);
}
for (const post of blogPosts) {
  assert.ok(Object.hasOwn(prerender.routes, `/blog/${post.slug}`), `Active article missing: ${post.slug}`);
}
console.log('PASS: 12 retired September 25 articles are absent from the publication inventory and build; active blog articles remain built.');
