const visitingAnnouncementPattern = /来日|初来日|japan\s*(?:tour|debut)|日本公演決定/i;

export function selectVisitingAnnouncementEntries(entries, {
  budget,
  seenUrls,
  sourceCounts,
  pageLimitForSource,
}) {
  const selected = [];
  for (const item of entries) {
    if (selected.length >= budget) break;
    if (!visitingAnnouncementPattern.test(item.entry.title + " " + item.entry.url)) continue;
    if (seenUrls.has(item.entry.url)) continue;
    if ((sourceCounts.get(item.section.sourceName) ?? 0) >= pageLimitForSource(item.section.sourceName)) continue;
    selected.push(item);
  }
  return selected;
}
