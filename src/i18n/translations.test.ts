import test from 'node:test';
import assert from 'node:assert/strict';
import { LOCALE_OPTIONS, TRANSLATIONS, type Locale } from './translations';

test('supports all 5 required languages with PT as primary', () => {
  const codes = LOCALE_OPTIONS.map((o) => o.code);
  assert.deepEqual(codes, ['pt', 'en', 'fr', 'de', 'es']);
});

test('all 5 locales contain complete non-empty translations for navigation, hero, profiles, and footer', () => {
  const locales: Locale[] = ['pt', 'en', 'fr', 'de', 'es'];
  for (const loc of locales) {
    const t = TRANSLATIONS[loc];
    assert.ok(t.nav.home.length > 0);
    assert.ok(t.nav.simulator.length > 0);
    assert.ok(t.nav.calculator.length > 0);
    assert.ok(t.nav.checklist.length > 0);
    assert.ok(t.nav.sources.length > 0);
    assert.ok(t.hero.title.length > 10);
    assert.ok(t.hero.primaryCta.length > 5);
    assert.ok(t.profiles.items.small.title.length > 0);
    assert.ok(t.profiles.items.medium_large.title.length > 0);
    assert.ok(t.profiles.items.cooperative.title.length > 0);
    assert.ok(t.footer.consultancyTitle.length > 0);
  }
});
