import test from 'node:test';
import assert from 'node:assert/strict';
import { LOCALE_OPTIONS, TRANSLATIONS, type Locale } from './translations';

test('supports all 6 required languages including Italian with PT as primary', () => {
  const codes = LOCALE_OPTIONS.map((o) => o.code);
  assert.deepEqual(codes, ['pt', 'en', 'fr', 'de', 'es', 'it']);
});

test('all 6 locales contain complete non-empty translations for navigation, hero, profiles, and footer', () => {
  const locales: Locale[] = ['pt', 'en', 'fr', 'de', 'es', 'it'];
  for (const loc of locales) {
    const t = TRANSLATIONS[loc];
    assert.ok(t.nav.home.length > 0);
    assert.ok(t.nav.simulator.length > 0);
    assert.ok(t.nav.calculator.length > 0);
    assert.ok(t.nav.checklist.length > 0);
    assert.ok(t.nav.sources.length > 0);
    assert.ok(t.common.regulatoryGovernanceBadge.length > 10);
    assert.ok(t.hero.title.length > 10);
    assert.ok(t.hero.primaryCta.length > 5);
    assert.ok(t.profiles.items.small.title.length > 0);
    assert.ok(t.profiles.items.medium_large.title.length > 0);
    assert.ok(t.profiles.items.cooperative.title.length > 0);
    assert.ok(t.footer.consultancyTitle.length > 0);
    assert.ok(t.footer.legalDisclaimer.length > 40);
    assert.ok(t.footer.researchNote.length > 0);
    assert.ok(t.footer.referenceStandardsTitle.length > 0);
    assert.ok(t.consultation.floatingBtn.length > 0);
    assert.ok(t.consultation.floatingBtnShort.length > 0);
    assert.ok(t.consultation.roiConsultCta.length > 0);
    assert.ok(t.consultation.simConsultCta.length > 0);
    assert.ok(t.consultation.modal.title.length > 0);
    assert.ok(t.consultation.modal.demoNoticeBody.length > 20);
    assert.equal(t.consultation.modal.focusOptions.length, 4);
    if (loc !== 'pt') {
      assert.notEqual(t.consultation.floatingBtn, TRANSLATIONS.pt.consultation.floatingBtn);
      assert.notEqual(t.hero.title, TRANSLATIONS.pt.hero.title);
      assert.notEqual(
        t.common.regulatoryGovernanceBadge,
        TRANSLATIONS.pt.common.regulatoryGovernanceBadge,
      );
    }
  }
});
