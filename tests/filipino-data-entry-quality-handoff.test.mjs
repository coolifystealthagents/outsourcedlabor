import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

import { blogPosts, blogDetails } from '../app/data.ts';
const page = fs.readFileSync('app/blog/[slug]/page.tsx', 'utf8');

test('retired article filipino-data-entry-quality-checks stays unpublished', () => {
  assert.ok(!blogPosts.some(post => post.slug === 'filipino-data-entry-quality-checks'));
  assert.ok(!Object.hasOwn(blogDetails, 'filipino-data-entry-quality-checks'));
});

test('blog renderer keeps the manager approval boundary beside a data-owned handoff', () => {
  assert.match(page, /serviceHandoff\?: ServiceHandoff/);
  assert.match(page, /The manager still owns exceptions and final approval/);
});
