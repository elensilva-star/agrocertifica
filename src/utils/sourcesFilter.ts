import type { OfficialSourceEntry, SourceCategory } from '../data/officialSourcesData';

function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function filterOfficialSources(
  sources: OfficialSourceEntry[],
  category: 'all' | SourceCategory,
  searchQuery: string,
): OfficialSourceEntry[] {
  const query = normalize(searchQuery);

  return sources.filter((item) => {
    if (category !== 'all' && item.category !== category) {
      return false;
    }
    if (!query) {
      return true;
    }
    const haystack = normalize(
      `${item.topic} ${item.authority} ${item.reference} ${item.category}`,
    );
    return haystack.includes(query);
  });
}
