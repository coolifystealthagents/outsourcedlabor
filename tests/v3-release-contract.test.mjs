import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
const read=(f)=>fs.readFileSync(path.join(process.cwd(),f),'utf8');

test('navigation is exactly the approved primary set',()=>{
  const s=read('app/site-navigation.tsx');
  assert.match(s,/Home/); assert.match(s,/Services/); assert.match(s,/Contact Us/);
  assert.match(s,/Escape/); assert.match(s,/focus/); assert.match(s,/Tab/);
});

test('Stealth Agents parent branding is global',()=>{
  const s=read('app/components.tsx');
  assert.match(s,/Powered by/); assert.match(s,/stealth-agents-logo\.png/g);
  assert.match(s,/Header/); assert.match(s,/Footer/);
});

test('contact experience renders the current approved reviews and team plate',()=>{
  const reviews=JSON.parse(read('app/refresh-reviews.json'));
  assert.deepEqual(reviews.map(review=>review.name),['Chad Sublet','Alex Behrens','Martine Cadet','Lee Maasen']);
  assert.ok(reviews.every(review=>review.quote.trim()));
  const contact=read('app/contact-us/page.tsx');
  assert.match(contact,/<ContactExperience><StandardContactForm endpoint="\/api\/contact" encoding="form"/);
  const shared=read('app/inner-pages.tsx');
  assert.match(shared,/import reviews from ['"]\.\/refresh-reviews\.json['"]/);
  assert.match(shared,/<\/section><Team\/><InnerReviews\/>/);
  assert.match(shared,/\/refresh-20261113\/bacolod-team\.png/);
  assert.match(shared,/The StealthAgents team together in Bacolod/);
  assert.match(shared,/aria-hidden=\{i>=reviews.length\?true:undefined\}/);
  assert.match(read('app/inner-pages.css'),/prefers-reduced-motion:reduce.*\.ip-review-track\{animation:none/);
  assert.ok(fs.statSync(path.join(process.cwd(),'public/refresh-20261113/bacolod-team.png')).size>0);
});

test('all services have page-specific operational depth',()=>{
  const native=JSON.parse(read('app/refresh-data.json')).services;
  const briefs=JSON.parse(read('app/services/published-service-data.json'));
  const playbooks=JSON.parse(read('app/services/service-playbooks.json'));
  const framing=JSON.parse(read('app/services/service-photo-framing.json'));
  const slugs=[...new Set([...native.map(service=>service.slug),...Object.keys(briefs)])].sort();
  assert.equal(slugs.length,36);
  assert.deepEqual(Object.keys(playbooks).sort(),slugs);
  assert.deepEqual(Object.keys(framing).sort(),slugs);
  for(const slug of slugs){
    const playbook=playbooks[slug];
    for(const field of ['audience','lead','benefit','starter','handoff']) assert.ok(playbook[field].trim(),slug+' '+field);
    assert.equal(playbook.scope.length,3,slug);
    assert.equal(playbook.workflow.length,3,slug);
    assert.ok(playbook.faq.question&&playbook.faq.answer,slug);
    const original=native.find(service=>service.slug===slug);
    const image=briefs[slug]?.photo??original?.image;
    assert.ok(fs.statSync(path.join(process.cwd(),'public',image)).size>0,slug);
    assert.ok(framing[slug].width>0&&framing[slug].height>0,slug);
  }
  for(const field of ['lead','benefit','handoff']) assert.equal(new Set(slugs.map(slug=>playbooks[slug][field])).size,slugs.length,field);
  const page=read('app/services/[slug]/page.tsx');
  assert.match(page,/ServiceDetail content=\{content\}/);
  const shared=read('app/inner-pages.tsx');
  for(const heading of ['What to prepare','What you receive','Quality checks','Frequently asked questions','Practical use cases']) assert.ok(shared.includes(heading),heading);
  assert.match(shared,/data-service-review-faq/);
  assert.match(shared,/data-photo-frame/);
});

test('all service pages include unique expanded operational content and responsive photography',()=>{
  const playbooks=JSON.parse(read('app/services/service-playbooks.json'));
  const expansion=JSON.parse(read('app/services/service-expansion.json'));
  const photos=JSON.parse(read('app/services/service-body-photos.json'));
  const slugs=Object.keys(playbooks).sort();
  assert.deepEqual(Object.keys(expansion).sort(),slugs);
  assert.deepEqual(Object.keys(photos).sort(),slugs);
  for(const slug of slugs){
    const entry=expansion[slug];
    for(const key of ['overview','challenge','tools','onboarding','performance']) assert.ok(entry[key].split(/\s+/).length>=20,slug+' '+key);
    assert.equal(entry.dailyTasks.length,3,slug);
    assert.equal(entry.industries.length,3,slug);
    assert.ok(entry.faq.question&&entry.faq.answer,slug);
    assert.equal(entry.related.length,3,slug);
    assert.ok(entry.related.every(related=>related!==slug&&slugs.includes(related)),slug);
    for(const key of ['src','small']) assert.ok(fs.statSync(path.join(process.cwd(),'public',photos[slug][key])).size>0,slug+' '+key);
    assert.ok(photos[slug].alt.length>25,slug);
  }
  for(const field of ['overview','challenge','tools','onboarding','performance']) assert.equal(new Set(slugs.map(slug=>expansion[slug][field])).size,slugs.length,field);
  assert.equal(new Set(slugs.map(slug=>photos[slug].src)).size,slugs.length);
  const shared=read('app/inner-pages.tsx');
  for(const term of ['Common business challenges','Operational benefits','Daily tasks and workloads','Tools and systems','Who this service supports','Staffing and onboarding','Communication and performance management','Book a free discovery call']) assert.ok(shared.includes(term),term);
  assert.match(shared,/playbook\.faq, expansion\.faq/);
  assert.match(shared,/loading="lazy" decoding="async"/);
});

test('editorial details gain TOC, related links, and conversion CTA',()=>{
  const s=read('app/editorial-navigator.tsx');
  for(const term of ['On this page','Related reading','Discuss this workflow','IntersectionObserver','details']) assert.match(s,new RegExp(term));
  assert.match(read('app/blog/layout.tsx'),/EditorialNavigator/);
  assert.match(read('app/research/layout.tsx'),/EditorialNavigator/);
});

test('conversion routes, canonical redirects, and security headers are configured',()=>{
  assert.match(read('app/contact/page.tsx'),/redirect\('\/contact-us'\)/);
  assert.match(read('app/thanks-whats-next/page.tsx'),/What happens next/i);
  const config=read('next.config.mjs');
  for(const term of ['x-forwarded-proto','www.outsourcedlabor.com','Strict-Transport-Security','Content-Security-Policy','X-Frame-Options']) assert.match(config,new RegExp(term));
});

test('contact API protections and accepted-only ACR delivery remain present',()=>{
  const route=read('app/api/contact/route.ts');
  for(const term of ['64_000','honeypot','limited','origin','content-type','EMAIL_RE']) assert.match(route,new RegExp(term,'i'));
  assert.match(route,/limited\(`ip:.*10\)/);
  assert.match(route,/limited\(`email:.*3\)/);
  const form=read('app/contact-us/StandardContactForm.tsx');
  assert.match(form,/data-acr-managed="react"/);
  assert.match(form,/if \(!response\.ok\) throw new Error\([^\n]+\);\s*submitAcrLead\(payload, "contact-form"\)/);
  assert.equal((form.match(/submitAcrLead\(payload,/g)||[]).length,1);
  assert.match(read('app/acr-submit.ts'),/tracker\.trackLead\(/);
  assert.match(read('app/acr-client.tsx'),/form\.dataset\.acrManaged === 'react'\) return/);
});

test('required first-party brand assets exist',()=>{
  for(const f of ['public/brand/stealth-agents-logo.png','public/brand/stealth-agents-team-bacolod.jpg','public/brand/stealth-agents-filipina-virtual-assistant.webp']) assert.ok(fs.statSync(path.join(process.cwd(),f)).size>0);
});
