import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

import { blogPosts, blogDetails } from '../app/data.ts';
const page = fs.readFileSync('app/blog/[slug]/page.tsx', 'utf8');

test('retired article outsourced-labor-quality-scorecard stays unpublished', () => {
  assert.ok(!blogPosts.some(post => post.slug === 'outsourced-labor-quality-scorecard'));
  assert.ok(!Object.hasOwn(blogDetails, 'outsourced-labor-quality-scorecard'));
});

test('blog renderer keeps the contextual handoff in the route-local article with owner approval', () => {
  assert.match(page, /const serviceHandoff = .*serviceHandoffs\[post\.slug\]/);
  assert.match(page, /datePublished: datedDetail\?\.published \|\| detail\.updated/);
  assert.match(page, /The manager still owns exceptions and final approval/);
});
