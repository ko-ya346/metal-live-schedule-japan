const visitingAnnouncementPattern = /(?:来日.{0,8}公演(?:が)?決定|初来日.{0,8}(?:公演|ツアー)|日本公演決定|japan\s*tour)/i;
const nonAnnouncementPattern = /(?:2日通し券|チケット情報|チケット販売|来日公演限定|パッチ|グッズ|\/items\/|\/order\/|\/ticket)/i;

function getAnnouncementDate(item) {
  const match = (item.entry.title + " " + item.entry.url).match(/(20\d{2})[./-](\d{1,2})[./-](\d{1,2})/);
  if (!match) return "";
  return match[1] + "-" + match[2].padStart(2, "0") + "-" + match[3].padStart(2, "0");
}

export function selectVisitingAnnouncementEntries(entries, {
  budget,
  seenUrls,
  sourceCounts,
  pageLimitForSource,
}) {
  const candidates = entries
    .filter((item) => visitingAnnouncementPattern.test(item.entry.title))
    .filter((item) => !nonAnnouncementPattern.test(item.entry.title + " " + item.entry.url))
    .filter((item) => !seenUrls.has(item.entry.url))
    .filter((item) => (sourceCounts.get(item.section.sourceName) ?? 0) < pageLimitForSource(item.section.sourceName))
    .sort((left, right) =>
      getAnnouncementDate(right).localeCompare(getAnnouncementDate(left)) ||
      (right.score ?? 0) - (left.score ?? 0) ||
      left.sectionIndex - right.sectionIndex ||
      left.entryIndex - right.entryIndex,
    );
  return candidates.slice(0, Math.max(0, budget));
}
