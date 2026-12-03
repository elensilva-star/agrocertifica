import test from 'node:test';
import assert from 'node:assert/strict';
import { OFFICIAL_SOURCES_CATALOG, SOURCE_CATEGORIES } from '../data/officialSourcesData';
import { filterOfficialSources } from './sourcesFilter';

test('official sources catalog contains all 25 entries across the 5 required categories', () => {
  assert.equal(OFFICIAL_SOURCES_CATALOG.length, 25);
  assert.equal(SOURCE_CATEGORIES.length, 5);

  for (const cat of SOURCE_CATEGORIES) {
    const count = OFFICIAL_SOURCES_CATALOG.filter((s) => s.category === cat).length;
    assert.ok(count >= 3, `Category ${cat} should have at least 3 entries`);
  }

  for (const item of OFFICIAL_SOURCES_CATALOG) {
    assert.match(item.url, /^https:\/\//);
  }
});

test('filterOfficialSources handles accents, categories, and international organizations', () => {
  const euList = filterOfficialSources(OFFICIAL_SOURCES_CATALOG, 'União Europeia', '');
  assert.equal(euList.length, 8);

  const intlList = filterOfficialSources(
    OFFICIAL_SOURCES_CATALOG,
    'Organismos Internacionais (OIT, FAO e OIC)',
    '',
  );
  assert.equal(intlList.length, 4);

  const otaMatches = filterOfficialSources(OFFICIAL_SOURCES_CATALOG, 'all', 'ocratoxina');
  assert.equal(otaMatches.length, 2);

  const faoMatch = filterOfficialSources(
    OFFICIAL_SOURCES_CATALOG,
    'Organismos Internacionais (OIT, FAO e OIC)',
    'agroflorestais',
  );
  assert.equal(faoMatch.length, 1);
  assert.equal(faoMatch[0].id, 'intl-fao-agroforestry');
});

test('supports localized official sources entries and localized category search', async () => {
  const { SOURCES_ENTRIES_BY_LOCALE, SOURCES_UI_BY_LOCALE } = await import('../i18n/sourcesI18n');
  const itEntries = SOURCES_ENTRIES_BY_LOCALE.it;
  assert.equal(itEntries.length, 25);

  const itMatches = filterOfficialSources(
    itEntries,
    'all',
    'Unione Europea',
    SOURCES_UI_BY_LOCALE.it.categories,
  );
  assert.equal(itMatches.length, 8);
});
