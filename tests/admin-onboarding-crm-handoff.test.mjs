import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

import { blogPosts, blogDetails } from '../app/data.ts';
const page = fs.readFileSync('app/blog/[slug]/page.tsx', 'utf8');

test('retired article philippines-admin-assistant-onboarding stays unpublished', () => {
  assert.ok(!blogPosts.some(post => post.slug === 'philippines-admin-assistant-onboarding'));
  assert.ok(!Object.hasOwn(blogDetails, 'philippines-admin-assistant-onboarding'));
});

test('blog renderer keeps the owner boundary and record-level modified time', () => {
  assert.match(page, /serviceHandoff\?: ServiceHandoff/);
  assert.match(page, /The manager still owns exceptions and final approval/);
  assert.match(page, /modifiedTime: detail\?\.updated/);
});
