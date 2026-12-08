function normalizeSourceUrl(value) {
  try {
    const url = new URL(value);
    url.hash = "";
    return url.toString();
  } catch {
    return null;
  }
}

export function findRejectedCandidateSource(sourceUrl, rejectedSources) {
  const normalizedSourceUrl = normalizeSourceUrl(sourceUrl);
  if (!normalizedSourceUrl) return null;

  return rejectedSources.find((rejectedSource) =>
    normalizeSourceUrl(rejectedSource.sourceUrl) === normalizedSourceUrl,
  ) ?? null;
}
