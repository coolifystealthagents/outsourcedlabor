import assert from 'node:assert/strict';
import fs from 'node:fs';
import { researchPosts } from '../app/fleet-content.ts';

// The historical QA sample research article was retired in the approved prune.
const slug = 'research-outsourced-qa-sample-size-decision';
const prerender = JSON.parse(fs.readFileSync('.next/prerender-manifest.json', 'utf8'));
const renderer = fs.readFileSync('app/research/[slug]/page.tsx', 'utf8');
const sitemap = fs.readFileSync('app/sitemap.xml/route.ts', 'utf8');
const legacyMetadata = JSON.parse(fs.readFileSync('app/aug19-meta.json', 'utf8'));
assert.ok(!researchPosts.some(post => post.slug === slug), 'Retired QA article is still listed');
assert.ok(!Object.hasOwn(legacyMetadata, slug), 'Retired QA article still has legacy sitemap metadata');
assert.ok(!Object.hasOwn(prerender.routes, `/research/${slug}`), 'Retired QA article is still prerendered');
assert.ok(!fs.existsSync(`.next/server/app/research/${slug}.html`), 'Retired QA article still has a built page');
assert.match(renderer, /if \(!post\) notFound\(\)/);
assert.match(sitemap, /researchPosts\.map\(post=>`\/research\/\$\{post\.slug\}`\)/);

// Preserve the generic bounded handoff and modified-date rendering for future research.
for (const required of [
  "const updated = 'updated' in post",
  'post.service',
  'href={post.service.href}',
  'modifiedTime:',
  'dateModified:',
  'article:modified_time',
]) {
  assert.ok(renderer.includes(required), `Research renderer is missing: ${required}`);
}
const playbooks = JSON.parse(fs.readFileSync('app/services/service-playbooks.json', 'utf8'));
const quality = playbooks['quality-audit-support'];
assert.ok(quality && quality.handoff && quality.workflow.length === 3, 'Quality Audit Support needs a reviewable workflow and handoff');
assert.ok(Object.hasOwn(prerender.routes, '/services/quality-audit-support'), 'Quality Audit Support is missing from the build');
console.log('PASS: Retired QA research stays unpublished, research handoff rendering remains available, and Quality Audit Support is built.');
