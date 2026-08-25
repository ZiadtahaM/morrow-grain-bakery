import fs from 'node:fs';
import assert from 'node:assert/strict';

const htmlIndex = fs.readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const htmlAbout = fs.readFileSync(new URL('./about.html', import.meta.url), 'utf8');
const htmlMenu = fs.readFileSync(new URL('./menu.html', import.meta.url), 'utf8');
const htmlContact = fs.readFileSync(new URL('./contact.html', import.meta.url), 'utf8');
const css = fs.readFileSync(new URL('./css/style.css', import.meta.url), 'utf8');

const checks = [
  ['homepage exists', htmlIndex.includes('<main id="main">')],
  ['about page exists', htmlAbout.includes('<main id="main">') && htmlAbout.includes('36 Hours of Fermentation')],
  ['menu page exists', htmlMenu.includes('<main id="main">') && htmlMenu.includes('Country sourdough')],
  ['contact page exists', htmlContact.includes('<main id="main">') && htmlContact.includes('data-contact-form')],
  ['independent bakery identity', htmlIndex.includes('Morrow & Grain')],
  ['assistant section', htmlIndex.includes('Ask the baker.')],
  ['server bridge', htmlIndex.includes('/api/bakery-assistant')],
  ['live status', htmlIndex.includes('aria-live="polite"') && htmlContact.includes('aria-live="polite"')],
  ['responsive assistant styles', css.includes('.baker-assist')],
  ['reduced motion', css.includes('prefers-reduced-motion')],
  ['structured json-ld about', htmlAbout.includes('application/ld+json')],
  ['structured json-ld menu', htmlMenu.includes('application/ld+json')],
  ['structured json-ld contact', htmlContact.includes('application/ld+json')],
];

for (const [name, passed] of checks) {
  assert.equal(passed, true, `Check failed: ${name}`);
}

console.log(`Bakery QA: ${checks.length}/${checks.length} checks passed`);
