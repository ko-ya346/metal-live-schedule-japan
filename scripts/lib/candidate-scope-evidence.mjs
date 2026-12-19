function normalizeForMatch(value) {
  return String(value ?? "")
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\s　"'“”‘’・･.,，.()（）\-ー]/g, "");
}

export function hasArtistNameEvidence(text, artist) {
  const normalizedArtist = normalizeForMatch(artist);
  if (!normalizedArtist) return false;

  if (/^[a-z0-9]{1,4}$/.test(normalizedArtist)) {
    const separatedLetters = [...normalizedArtist].join("[^a-z0-9]*");
    const pattern = new RegExp(
      "(?<![a-z0-9])" + separatedLetters + "(?![a-z0-9])",
      "iu",
    );
    return pattern.test(String(text ?? "").normalize("NFKC"));
  }

  return normalizeForMatch(text).includes(normalizedArtist);
}

export function hasOfficialBandMetalEvidence(candidate, summaries, eventSource, heavySignalKeywords) {
  const candidateArtists = candidate.artists.map(normalizeForMatch);
  return summaries.some((summary) => {
    if (summary.error || summary === eventSource) return false;
    let host = "";
    try { host = new URL(summary.url).hostname.toLowerCase(); } catch { return false; }
    if (!host.endsWith(".bandcamp.com")) return false;
    const titleAndHeadings = [summary.title, ...(summary.headings ?? [])]
      .filter(Boolean).join(" ");
    if (!candidateArtists.some((artist) => hasArtistNameEvidence(titleAndHeadings, artist))) return false;
    const text = [summary.description, summary.text, summary.bodyText].filter(Boolean).join(" ").toLowerCase();
    return heavySignalKeywords.some((keyword) => text.includes(keyword.toLowerCase()));
  });
}
