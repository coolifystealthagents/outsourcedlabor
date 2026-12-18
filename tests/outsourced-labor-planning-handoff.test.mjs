import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

import { blogPosts, blogDetails } from '../app/data.ts';
const page = fs.readFileSync('app/blog/[slug]/page.tsx', 'utf8');

test('outsourced labor planning owns its vendor coordination handoff', () => {
  assert.ok(blogPosts.some(post => post.slug === 'outsourced-labor-planning'));
  const record = blogDetails['outsourced-labor-planning'];
  assert.equal(record.updated, '2026-09-04');
  assert.equal(record.serviceHandoff.href, '/services/vendor-coordination');
  assert.equal(record.serviceHandoff.label, 'vendor coordination support');
  assert.ok(record.serviceHandoff.copy.includes('escalation rules'));
});

test('blog renderer accepts a data-owned service handoff', () => {
  assert.match(page, /serviceHandoff\?: ServiceHandoff/);
  assert.match(page, /\?\.serviceHandoff \|\| serviceHandoffs\[post\.slug\]/);
  assert.match(page, /The manager still owns exceptions and final approval/);
});