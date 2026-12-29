export function hasEventSpecificUrlDateEvidence(urlValue, date, text) {
  if (!/^\\d{4}-\\d{2}-\\d{2}$/.test(String(date ?? ""))) return false;

  let url;
  try {
    url = new URL(urlValue);
  } catch {
    return false;
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") return false;

  const [year, month, day] = date.split("-");
  const pathSegments = url.pathname.split("/").filter(Boolean);
  const compactDate = year + month + day;
  const separatedDate = year + "-" + month + "-" + day;
  const dottedDate = year + "." + month + "." + day;
  const pathHasExactDate = pathSegments.some((segment) =>
    segment === compactDate || segment === separatedDate || segment === dottedDate,
  ) || pathSegments.some((segment, index) =>
    segment === year &&
    pathSegments[index + 1] === month &&
    pathSegments[index + 2] === day,
  );

  if (!pathHasExactDate) return false;

  const monthNumber = Number(month);
  const dayNumber = Number(day);
  const monthDayPattern = new RegExp(
    "(?:^|[^0-9])0?" + monthNumber +
      "(?:\\s*[/.-]\\s*|\\s*月\\s*)0?" + dayNumber +
      "(?:\\s*日)?(?:[^0-9]|$)",
  );
  const normalizedText = String(text ?? "").normalize("NFKC");
  return monthDayPattern.test(normalizedText);
}
