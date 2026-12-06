import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const source = fs.readFileSync('public/reference-home.js', 'utf8');
function page(reduced = false, reveal = false, keyboard = false) {
  const classes = new Set(), events = {}, attrs = {}, observers = [];
  const ribbon = { classList: { toggle(key, value) { value ? classes.add(key) : classes.delete(key); } } };
  const toggle = { setAttribute(key, value) { attrs[key] = value; }, addEventListener(key, handler) { events[key] = handler; } };
  const price = { textContent: 'Ver precios vigentes' };
  const link = { href: '/recorrido', getAttribute() { return this.href; } };
  const targetLink = { setAttribute(key, value) { this[key] = value; } };
  const target = { closest() { return targetLink; } };
  const media = { matches: reduced, addEventListener(key, handler) { events.media = handler; } };
  const elements = { '.reference-ribbon': ribbon, '.reference-motion-toggle': toggle, '#hero-price': price, '[data-reference-price]': target, '#hero-price-link': link };
  const animations = [];
  const picture = { id: '', matches: () => true, animate(frames, options) { animations.push({ frames, options }); } };
  const document = { body: { classList: { contains() { return true; } } }, documentElement: { dataset: { input: keyboard ? 'keyboard' : 'pointer' } }, querySelector: key => elements[key], querySelectorAll: () => reveal ? [picture] : [], addEventListener(key, handler) { events[key] = handler; } };
  class IntersectionObserver { constructor(callback) { events.intersection = callback; } observe() {} unobserve() {} }
  vm.runInNewContext(source, { document, matchMedia: () => media, window: { IntersectionObserver }, IntersectionObserver, MutationObserver: class { constructor(callback) { observers.push(callback); } observe() {} } });
  return { classes, events, attrs, target, targetLink, price, link, media, document, sync: observers[0], picture, animations };
}
const normal = page();
assert.equal(normal.target.textContent, 'Ver precios');
assert.equal(normal.classes.has('is-paused'), false);
normal.events.click();
assert.equal(normal.classes.has('is-paused'), true);
assert.equal(normal.attrs['aria-pressed'], 'true');
normal.events.click();
assert.equal(normal.classes.has('is-paused'), false);
normal.price.textContent = 'USD 26,600';
normal.link.href = '/cotizacion?manzana=C&lote=2&moneda=USD';
normal.sync();
assert.equal(normal.target.textContent, normal.price.textContent);
assert.equal(normal.targetLink.href, normal.link.href);
normal.document.hidden = true;
normal.events.visibilitychange();
assert.equal(normal.classes.has('is-background'), true);
const gentle = page(true);
assert.equal(gentle.classes.has('is-paused'), true);
gentle.media.matches = false;
gentle.events.media();
assert.equal(gentle.classes.has('is-paused'), false);
const reveal = page(false, true);
reveal.events.intersection([{ isIntersecting: true, target: reveal.picture }]);
assert.equal(reveal.animations.length, 1);
assert.equal(reveal.animations[0].frames[1].opacity, 1);
assert.equal(reveal.animations[0].options.duration, 1500);
for (const protectedPage of [page(true, true), page(false, true, true)]) {
  protectedPage.events.intersection([{ isIntersecting: true, target: protectedPage.picture }]);
  assert.equal(protectedPage.animations.length, 0);
}
console.log('PASS: pause/resume, reduced-motion and keyboard-safe reveals, background pause and catalog-linked prices.');
