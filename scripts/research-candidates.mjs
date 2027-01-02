import { createHash } from "node:crypto";
import { execFile } from "node:child_process";
import { request as httpRequest } from "node:http";
import { request as httpsRequest } from "node:https";
import { readFile, writeFile } from "node:fs/promises";
import { promisify } from "node:util";
import { candidateEvents } from "../src/data/candidate_events.ts";
import { rejectedCandidateSources } from "../src/data/rejected_candidate_sources.ts";
import { publishedEvents } from "../src/data/events.ts";
import { canFetchUrl } from "./lib/robots-policy.mjs";
import { findRejectedCandidateSource } from "./lib/rejected-candidate-sources.mjs";
import { selectVisitingAnnouncementEntries } from "./lib/visiting-announcement-selection.mjs";
import { hasEventSpecificUrlDateEvidence } from "./lib/event-date-evidence.mjs";
import { hasArtistNameEvidence, hasOfficialBandMetalEvidence } from "./lib/candidate-scope-evidence.mjs";
import {
  scheduledArtistNames,
  scheduledEntityKeywords,
  scheduledTicketDomains,
  scheduledVenueNames,
} from "./lib/registered-schedule-targets.mjs";
import {
  discoveryArtistKeywords,
  priorityArtistKeywords,
  priorityArtistSources,
} from "../src/data/watchTargets.ts";

async function loadDotEnvFile(filePath) {
  let content;

  try {
    content = await readFile(filePath, "utf8");
  } catch (error) {
    if (error.code === "ENOENT") {
      return;
    }

    throw error;
  }

  const existingKeys = new Set(Object.keys(process.env));

  for (const line of content.split("\n")) {
    const trimmedLine = line.trim();

    if (!trimmedLine || trimmedLine.startsWith("#")) {
      continue;
    }

    const separatorIndex = trimmedLine.indexOf("=");

    if (separatorIndex === -1) {
      continue;
    }

    const key = trimmedLine.slice(0, separatorIndex).trim();
    let value = trimmedLine.slice(separatorIndex + 1).trim();

    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    if (!existingKeys.has(key)) {
      process.env[key] = value.replaceAll("\\n", "\n");
    }
  }
}

await loadDotEnvFile(".env.local");

const args = new Map();
for (const arg of process.argv.slice(2)) {
  const match = arg.match(/^--([^=]+)=(.*)$/);
  if (match) {
    args.set(match[1], match[2]);
  } else {
    args.set(arg.replace(/^--/, ""), "true");
  }
}

const inputPath = args.get("input") ?? "research-links.md";
const reportPath = args.get("report") ?? null;
const shouldWrite = args.has("write");
const promptOnly = args.has("prompt-only");
const maxPagesPerSource = Number(args.get("max-pages") ?? "3");
const pageLimitForSource = (sourceName) => {
  const normalizedSourceName = normalizeForMatch(sourceName);
  if (normalizedSourceName.includes("eplusmetal/hardcorepage3")) {
    return Math.max(maxPagesPerSource, 6);
  }
  return normalizedSourceName.includes("livenationhip")
    ? Math.max(maxPagesPerSource, 5)
    : maxPagesPerSource;
};
const maxTotalPages = Number(args.get("max-total-pages") ?? "24");
const collectionSlotIndex = Number(process.env.RESEARCH_COLLECTION_SLOT_INDEX ?? Math.floor(Date.now() / (8 * 60 * 60 * 1000)));
const promptMode = args.get("prompt-mode") === "full" ? "full" : "compact";
const isCompactPrompt = promptMode === "compact";
const bodyCharLimit = Number(args.get("body-chars") ?? (isCompactPrompt ? "450" : "5000"));
const maxSnippets = Number(args.get("max-snippets") ?? "6");
const snippetCharLimit = Number(args.get("snippet-chars") ?? "180");
const knownSummaryLimit = Number(args.get("known-limit") ?? "12");
const promptTokenBudget = Number(args.get("prompt-token-budget") ?? "4000");
const fetchTimeoutMs = Number(args.get("fetch-timeout-ms") ?? "25000");
const fetchRetryCount = Number(args.get("fetch-retries") ?? "3");
const retryBaseDelayMs = Number(args.get("fetch-retry-delay-ms") ?? "1500");
const llmTimeoutMs = Number(process.env.CANDIDATE_LLM_TIMEOUT_MS ?? 15 * 60 * 1000);
const runFile = promisify(execFile);
const model =
  process.env.CANDIDATE_LLM_MODEL ||
  process.env.OPENAI_MODEL ||
  "gpt-4.1-mini";
const apiKey =
  process.env.CANDIDATE_LLM_API_KEY ||
  process.env.OPENAI_API_KEY ||
  "";
const llmBaseUrl = (
  process.env.CANDIDATE_LLM_BASE_URL ||
  process.env.OPENAI_BASE_URL ||
  "https://api.openai.com/v1"
).replace(/\/+$/, "");
const candidateReviewModel =
  process.env.CANDIDATE_REVIEW_LLM_MODEL ||
  (isLoopbackUrl(llmBaseUrl) ? "qwen3:8b" : null);
const datePattern = /^\d{4}-\d{2}-\d{2}$/;
const today = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Asia/Tokyo",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
}).format(new Date());
const reviewNeededDomesticCandidateArtistNames = [...new Set(candidateEvents.filter((candidate) => candidate.reviewStatus === "review_needed" && candidate.eventStatus === "scheduled" && candidate.date >= today && !candidate.isInternational).flatMap((candidate) => candidate.artists).map((artist) => artist.trim()).filter(Boolean))];
const reviewNeededDomesticCandidateArtistKeywords = reviewNeededDomesticCandidateArtistNames.map(normalizeForMatch).filter(Boolean);

function normalizeUrl(value, baseUrl) {
  try {
    const url = new URL(value, baseUrl);
    url.hash = "";
    return url.toString();
  } catch {
    return null;
  }
}

function decodeHtml(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;|&#160;|&#xA0;/gi, " ")
    .replace(/&quot;/g, '"')
    .replace(/&#039;|&#x27;/gi, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function stripTags(value) {
  return decodeHtml(
    value
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
      .replace(/<[^>]*>/g, " "),
  );
}

function compactText(value) {
  return String(value ?? "").replace(/\s+/g, " ").trim();
}

function truncateText(value, maxLength) {
  const text = compactText(value);

  if (text.length <= maxLength) {
    return text;
  }

  return `${text.slice(0, maxLength - 1).trim()}…`;
}

function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function getRetryDelay(attempt) {
  return retryBaseDelayMs * attempt;
}

function isRetryableFetchError(error) {
  const message = error instanceof Error ? error.message : String(error);
  const statusMatch = message.match(/^HTTP (\d{3})$/);

  if (statusMatch) {
    const status = Number(statusMatch[1]);
    return status === 408 || status === 429 || status >= 500;
  }

  return (
    error?.name === "AbortError" ||
    message.includes("timeout") ||
    message.includes("aborted") ||
    message.includes("fetch failed")
  );
}

function extractMetaContent(html, name) {
  const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(
    `<meta[^>]*(?:name|property)=["']${escapedName}["'][^>]*content=["']([^"']+)["'][^>]*>`,
    "i",
  );
  const reversePattern = new RegExp(
    `<meta[^>]*content=["']([^"']+)["'][^>]*(?:name|property)=["']${escapedName}["'][^>]*>`,
    "i",
  );

  return decodeHtml(html.match(pattern)?.[1] ?? html.match(reversePattern)?.[1] ?? "");
}

function slugify(value) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 56);
}

function shortHash(value) {
  return createHash("sha1").update(value).digest("hex").slice(0, 8);
}

function formatValue(value, indentLevel) {
  if (value === null) {
    return "null";
  }

  if (Array.isArray(value)) {
    if (value.length === 0) {
      return "[]";
    }

    const indent = " ".repeat(indentLevel);
    const childIndent = " ".repeat(indentLevel + 4);
    const items = value
      .map((item) => `${childIndent}${formatValue(item, indentLevel + 4)},`)
      .join("\n");

    return `[\n${items}\n${indent}]`;
  }

  if (typeof value === "string") {
    return JSON.stringify(value);
  }

  if (typeof value === "object") {
    return formatObject(value, Object.keys(value), indentLevel);
  }

  return String(value);
}

function formatObject(object, keys, indentLevel = 4) {
  const indent = " ".repeat(indentLevel);
  const childIndent = " ".repeat(indentLevel + 4);
  const lines = keys
    .filter((key) => object[key] !== undefined)
    .map(
      (key) => `${childIndent}${key}: ${formatValue(object[key], indentLevel + 4)},`,
    );

  return `${indent}{\n${lines.join("\n")}\n${indent}}`;
}

function formatCandidateObject(candidate) {
  return `${formatObject(candidate, [
    "id",
    "artists",
    "tourName",
    "date",
    "endDate",
    "prefecture",
    "venue",
    "genres",
    "isInternational",
    "ticketUrl",
    "ticketLinks",
    "imageUrl",
    "organizerName",
    "organizerUrl",
    "officialUrl",
    "sourceUrl",
    "sourceType",
    "sourceName",
    "confidence",
    "eventStatus",
    "reviewStatus",
    "reviewNotes",
    "collectedAt",
    "reviewedAt",
  ])},`;
}

function hasExplicitDateEvidence(text, date) {
  if (!date) return false;
  const [year, month, day] = date.split("-");
  const monthNumber = Number(month);
  const dayNumber = Number(day);
  const normalized = normalizeForMatch(text);
  const rawNormalized = String(text ?? "").normalize("NFKC").toLowerCase();
  const compactDate = `${year}${month}${day}`;
  const delimitedDate = new RegExp(
    `(?:^|\\D)${year}[./-]0?${monthNumber}[./-]0?${dayNumber}(?:\\D|$)`,
  );
  const japaneseDate = new RegExp(
    `${year}\\s*年\\s*0?${monthNumber}\\s*月\\s*0?${dayNumber}\\s*日`,
  );
  const trailingYearDate = new RegExp(
    "(^|[^0-9])0?" + monthNumber + "0?" + dayNumber + year + "([^0-9]|$)",
  );
  return normalized.includes(compactDate) ||
    delimitedDate.test(rawNormalized) ||
    japaneseDate.test(rawNormalized) ||
    trailingYearDate.test(normalized);
}

const japanesePrefectureNames = [
  "北海道", "青森県", "岩手県", "宮城県", "秋田県", "山形県", "福島県",
  "茨城県", "栃木県", "群馬県", "埼玉県", "千葉県", "東京都", "神奈川県",
  "新潟県", "富山県", "石川県", "福井県", "山梨県", "長野県", "岐阜県",
  "静岡県", "愛知県", "三重県", "滋賀県", "京都府", "大阪府", "兵庫県",
  "奈良県", "和歌山県", "鳥取県", "島根県", "岡山県", "広島県", "山口県",
  "徳島県", "香川県", "愛媛県", "高知県", "福岡県", "佐賀県", "長崎県",
  "熊本県", "大分県", "宮崎県", "鹿児島県", "沖縄県",
];

function normalizeJapanesePrefecture(value) {
  const text = toNullableString(value);
  if (!text) return null;
  return japanesePrefectureNames.find((prefecture) => text.startsWith(prefecture)) ?? text;
}

const japaneseCityNames = [
  "Tokyo", "Osaka", "Kyoto", "Nagoya", "Fukuoka", "Sapporo", "Sendai",
  "Kawasaki", "Yokohama", "Kobe", "Hiroshima", "Chiba", "Saitama", "Niigata",
  "Shizuoka", "Hamamatsu", "Matsuyama", "Takamatsu", "Okayama", "Kumamoto",
  "Kagoshima", "Naha", "Mito", "Utsunomiya", "Kanazawa", "Nagasaki", "Morioka",
  "Aomori", "Akita", "Yamagata", "Koriyama", "Kofu", "Nagano", "Toyama", "Fukui",
  "Otsu", "Wakayama", "Tsu", "Gifu", "Tottori", "Matsue", "Tokushima", "Kochi", "Oita",
  "広島", "大阪", "神戸", "福岡", "小倉", "渋谷", "埼玉", "新宿",
];
const japanShowAnnouncementPattern = /\b(?:japan(?:\s+(?:tour|shows?|dates?|gigs?|concerts?|leg|festival|20\d{2}))|(?:tour|shows?|dates?|gigs?|concerts?|leg)\s+in\s+japan)\b|日本(?:公演|ツアー|開催|上陸)|来日(?:公演|決定|ツアー)|国内(?:公演|ツアー|開催)/i;
const explicitForeignTourPattern = /\b(?:north america|south america|european? tour|europe|united states|usa|canada|mexico|uk tour|united kingdom|australia|new zealand)\b/i;

function hasKnownVenuePrefecture(candidate) {
  if (!candidate.venue || !candidate.prefecture) return false;
  const candidateVenue = normalizeForMatch(candidate.venue);
  if (candidateVenue.length < 5) return false;

  return publishedEvents.some((event) => {
    if (event.prefecture !== candidate.prefecture || !event.venue) return false;
    const knownVenue = normalizeForMatch(event.venue);
    return knownVenue.length >= 5 &&
      (knownVenue === candidateVenue || knownVenue.includes(candidateVenue) || candidateVenue.includes(knownVenue));
  });
}

function getSameEventSupportText(candidate, summaries) {
  if (!candidate.date || !candidate.venue) return "";
  const venue = normalizeForMatch(candidate.venue);
  return summaries
    .filter((summary) => !summary.error)
    .filter((summary) => {
      const text = [
        summary.linkTitle, summary.title, summary.description,
        ...(summary.headings ?? []), summary.scopeEvidence ?? [],
        summary.text, summary.bodyText,
      ].filter(Boolean).join(" ");
      const normalizedText = normalizeForMatch(text);
      return hasExplicitDateEvidence(text, candidate.date) &&
        normalizedText.includes(venue) &&
        candidate.artists.some((artist) => hasArtistNameEvidence(text, artist));
    })
    .map((summary) => [
      summary.linkTitle, summary.title, summary.description,
      ...(summary.headings ?? []), summary.scopeEvidence ?? [],
      summary.text, summary.bodyText,
    ].filter(Boolean).join(" "))
    .join(" ");
}

function getCandidateJapanLocationFailureReason(candidate, sourceText, eventContextText, sourceUrl = null) {
  const normalizedSource = normalizeForMatch(sourceText);
  const knownVenueMatchesPrefecture = hasKnownVenuePrefecture(candidate);
  if (candidate.date && !hasExplicitDateEvidence(sourceText, candidate.date) &&
    !hasEventSpecificUrlDateEvidence(sourceUrl, candidate.date, sourceText)) {
    return "根拠ページに候補の日付が確認できない";
  }
  if (candidate.venue && !normalizedSource.includes(normalizeForMatch(candidate.venue))) {
    return "根拠ページに候補の会場名が確認できない";
  }
  const hasGroundedPrefecture = !candidate.prefecture ||
    normalizedSource.includes(normalizeForMatch(candidate.prefecture)) || knownVenueMatchesPrefecture;

  const normalizedContext = normalizeForMatch(eventContextText);
  const hasJapanesePrefecture = japanesePrefectureNames.some((name) =>
    normalizedContext.includes(normalizeForMatch(name)),
  );
  const hasJapaneseCity = japaneseCityNames.some((name) =>
    normalizedContext.includes(normalizeForMatch(name)),
  );
  const hasExplicitJapanShow = japanShowAnnouncementPattern.test(eventContextText);
  const hasDateAndVenue = Boolean(candidate.date && candidate.venue);
  const hasJapaneseLocation = hasJapanesePrefecture || hasExplicitJapanShow ||
    (hasDateAndVenue && hasJapaneseCity) || knownVenueMatchesPrefecture;

  if (!hasJapaneseLocation && explicitForeignTourPattern.test(eventContextText)) {
    return candidate.date || candidate.venue
      ? "根拠ページが海外公演を示し、日本公演の根拠が確認できない"
      : "根拠ページに日本公演の告知が確認できない";
  }

  return hasJapaneseLocation && hasGroundedPrefecture
    ? null
    : "Codex確認要: 根拠ページから日本国内の開催地・都道府県を明確に判断できない";
}

function getAutoAdoptionEvidence(candidate, summaries, knownArtistNames) {
  if (
    candidate.eventStatus !== "scheduled" ||
    candidate.isInternational ||
    !candidate.date ||
    candidate.date < today ||
    !candidate.prefecture ||
    !candidate.venue ||
    !["band_official", "venue", "promoter", "ticket"].includes(candidate.sourceType)
  ) return null;

  const matchedKnownArtist = candidate.artists.find((artist) =>
    knownArtistNames.has(normalizeForMatch(artist)),
  );
  if (!matchedKnownArtist || !candidate.genres.some(isHeavyGenre)) return null;

  const source = summaries.find((summary) =>
    !summary.error && normalizeUrl(summary.url) === normalizeUrl(candidate.sourceUrl),
  );
  if (!source) return null;

  const sourceText = normalizeForMatch([
    source.title,
    source.description,
    ...(source.headings ?? []),
    source.text,
    source.bodyText,
    getSameEventSupportText(candidate, summaries),
  ].filter(Boolean).join(" "));
  const requiredFieldsMatch = hasArtistNameEvidence(sourceText, matchedKnownArtist) &&
    hasExplicitDateEvidence(sourceText, candidate.date) &&
    sourceText.includes(normalizeForMatch(candidate.prefecture)) &&
    sourceText.includes(normalizeForMatch(candidate.venue));
  if (!requiredFieldsMatch) return null;

  const verifiedArtists = candidate.artists.filter((artist) =>
    hasArtistNameEvidence(sourceText, artist),
  );
  return { sourceType: candidate.sourceType, sourceUrl: candidate.sourceUrl, sourceText, verifiedArtists };
}

function getCandidateScopeFailureReason(candidate, summaries, knownScopeArtistNames) {
  const source = summaries.find((summary) =>
    !summary.error && normalizeUrl(summary.url) === normalizeUrl(candidate.sourceUrl),
  );
  if (!source) return "候補の根拠ページを取得できない";

  const candidateFields = [
    ...candidate.artists,
    candidate.tourName,
    candidate.prefecture,
    candidate.venue,
  ].filter(Boolean);
  if (candidateFields.some((value) => String(value).includes("\uFFFD"))) {
    return "根拠ページの文字化けにより出演者・会場を確認できない";
  }

  const sourceText = [source.linkTitle, source.title, source.description, ...(source.headings ?? []), source.scopeEvidence ?? [], source.text, source.bodyText]
    .filter(Boolean)
    .join(" ");
  const supportText = getSameEventSupportText(candidate, summaries);
  const groundedSourceText = [sourceText, supportText].filter(Boolean).join(" ");
  const lowerSourceText = groundedSourceText.toLowerCase();
  const unsupportedShortArtist = candidate.artists.find((artist) => {
    const normalizedArtist = normalizeForMatch(artist);
    return /^[a-z0-9]{1,4}$/.test(normalizedArtist) &&
      !hasArtistNameEvidence(groundedSourceText, artist);
  });
  if (unsupportedShortArtist) {
    return "根拠ページに候補アーティスト名の独立した一致がない（" + unsupportedShortArtist + "）";
  }
  const candidateNames = [...candidate.artists, candidate.tourName].filter(Boolean);
  const eventContexts = candidateNames.flatMap((name) => {
    const needle = String(name).toLowerCase();
    if (!needle) return [];
    const contexts = [];
    const position = lowerSourceText.indexOf(needle);
    if (position >= 0) {
      contexts.push(lowerSourceText.slice(
        Math.max(0, position - 600),
        position + needle.length + 600,
      ));
    }
    return contexts;
  });
  if (eventContexts.length === 0) {
    return "根拠ページ本文に候補の出演者名・公演名が見つからない";
  }

  const eventContextText = eventContexts.join(" ");
  const isTalkOrNonMusicFormat =
    /\b(?:talk event|talk show|lecture|interview|podcast|screening)\b|トーク(?:イベント|ショー|ライブ)|トーク・イベント|講演(?:会)?|対談|インタビュー|朗読会|上映会|試写会|語り尽くす|語りつくす|語っておきたい/i.test(eventContextText);
  const hasConfirmedLivePerformance =
    /\b(?:concert|festival|live performance|band live)\b|生演奏|演奏あり|ライブ演奏|音楽ライブ|ライブ(?:公演|出演|パフォーマンス)|フェスティバル/i.test(eventContextText);
  if (isTalkOrNonMusicFormat && !hasConfirmedLivePerformance) {
    return "トーク・講演等のイベントで、音楽ライブ演奏の根拠がない";
  }

  const explicitNonHeavyGenres = new Set(["pop", "kpop", "jpop", "dancepop", "idol", "hiphop", "r&b", "edm", "reggae", "ragga"]);
  const normalizedCandidateGenres = candidate.genres.map(normalizeForMatch);
  const hasCandidateHeavyGenre = normalizedCandidateGenres.some((genre) =>
    heavySignalKeywords.some((keyword) => genre.includes(normalizeForMatch(keyword))),
  );
  if (
    normalizedCandidateGenres.some((genre) => explicitNonHeavyGenres.has(genre)) &&
    !hasCandidateHeavyGenre
  ) {
    return "候補のジャンルがPop等の明示的な非ヘヴィ系";
  }

  const isKnownHeavyArtist = candidate.artists.some((artist) =>
    knownScopeArtistNames.has(normalizeForMatch(artist)),
  );
  const hasHeavySourceContext = heavySignalKeywords.some((keyword) =>
    eventContextText.toLowerCase().includes(keyword.toLowerCase()),
  );
  if (
    !isKnownHeavyArtist &&
    !hasHeavySourceContext &&
    /お笑い芸人|お笑い|漫才|プロ野球|野球解説者|球団|マスコットキャラクター/i.test(groundedSourceText)
  ) {
    return "根拠ページがスポーツ・芸能イベントを示し、音楽公演の根拠がない";
  }

  const hasExplicitHeavyEvidence = heavySignalKeywords.some((keyword) =>
    eventContextText.includes(keyword.toLowerCase()),
  );
  const hasExplicitNonHeavyEvidence =
    /\b(?:indie|independent|pop(?:[ -]?rock)?|k[ -]?pop|j[ -]?pop|idol|girl group|boy band|singer[- ]songwriter|alternative rock|reggae|ragga|dancehall)\b/i.test(eventContextText) ||
    /インディー|ポップ[\s・･-]*(?:ロック|ス)?|アイドル|ガール(?:ズ)?グループ|シンガーソングライター|レゲエ/.test(eventContextText);

  if (hasExplicitNonHeavyEvidence && !hasExplicitHeavyEvidence && !isKnownHeavyArtist) {
    return "公式ページにポップ／インディー等の明示があり、ヘヴィ系の根拠がない";
  }

  const locationFailureReason = getCandidateJapanLocationFailureReason(candidate, groundedSourceText, eventContextText, source.url);
  if (locationFailureReason) return locationFailureReason;

  if (isKnownHeavyArtist) return null;

  if (!hasExplicitHeavyEvidence && !hasOfficialBandMetalEvidence(candidate, summaries, source, heavySignalKeywords)) {
    return "既知の対象アーティストも、ページ本文のメタル／ヘヴィ系根拠も確認できない";
  }
  return null;
}

function toPublishedEvent(candidate, evidence, knownArtistGenres) {
  const tourName = candidate.tourName &&
    evidence.sourceText.includes(normalizeForMatch(candidate.tourName))
    ? candidate.tourName
    : candidate.artists[0];
  const genres = [...new Set(candidate.artists.flatMap((artist) =>
    knownArtistGenres.get(normalizeForMatch(artist)) ?? [],
  ))];
  return {
    id: candidate.id,
    artists: evidence.verifiedArtists,
    tourName,
    date: candidate.date,
    ...(candidate.endDate ? { endDate: candidate.endDate } : {}),
    prefecture: candidate.prefecture,
    venue: candidate.venue,
    genres: genres.length > 0 ? genres : ["Heavy Metal"],
    isInternational: false,
    ticketUrl: evidence.sourceType === "ticket"
      ? evidence.sourceUrl
      : candidate.ticketUrl ?? candidate.ticketLinks?.[0]?.url ?? null,
    imageUrl: null,
    officialUrl: evidence.sourceType === "ticket" ? null : evidence.sourceUrl,
    status: "scheduled",
    candidateCreatedAt: candidate.collectedAt,
    publishedAt: today,
    updatedAt: today,
  };
}

async function appendPublishedEvents(newEvents) {
  if (!shouldWrite || newEvents.length === 0) return;

  const eventFilePath = new URL("../src/data/events.ts", import.meta.url);
  const fileContent = await readFile(eventFilePath, "utf8");
  const markerPattern = /\n\];[ \t]*\n\nexport const publishedEvents = realEvents;/;
  const markerMatch = fileContent.match(markerPattern);
  const insertIndex = markerMatch?.index ?? -1;
  if (insertIndex === -1) throw new Error("real events array end not found");

  const keys = [
    "id", "artists", "tourName", "date", "endDate", "prefecture", "venue",
    "genres", "isInternational", "ticketUrl", "ticketLinks", "imageUrl",
    "organizerName", "organizerUrl", "officialUrl", "status",
    "candidateCreatedAt", "publishedAt", "updatedAt",
  ];
  const insertion = newEvents.map((event) => `\n${formatObject(event, keys)},`).join("");
  const precedingContent = fileContent.slice(0, insertIndex).trimEnd();
  const separator = precedingContent.endsWith(",") ? "" : ",";
  await writeFile(eventFilePath, `${precedingContent}${separator}${insertion}${fileContent.slice(insertIndex)}`);
}

function parseResearchSections(markdown) {
  const sections = [];
  const sectionPattern =
    /#### ([^\n]+)\n\n([\s\S]*?)(?=\n#### |\n### |\n## |\n$)/g;
  let match;

  while ((match = sectionPattern.exec(markdown)) !== null) {
    const sourceName = match[1].trim();
    const body = match[2];
    const lines = body.split("\n");
    const entries = [];

    for (let index = 0; index < lines.length; index += 1) {
      const titleLine = lines[index]?.trim();
      const urlLine = lines[index + 1]?.trim();

      if (!titleLine?.startsWith("- ") || !urlLine?.startsWith("http")) {
        continue;
      }

      const title = titleLine.slice(2).trim();
      const url = normalizeUrl(urlLine);

      if (url) {
        entries.push({ title, url });
      }
    }

    const error = lines.find((line) => line.trim().startsWith("- 取得失敗:"))?.trim().replace("- 取得失敗:", "").trim() ?? null;
    sections.push({ sourceName, entries, error });
  }

  return sections;
}

function buildKnownIdSet() {
  return new Set([
    ...publishedEvents.map((event) => event.id),
    ...candidateEvents.map((candidate) => candidate.id),
  ]);
}

function normalizeForMatch(value) {
  return String(value ?? "")
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\s　"'“”‘’・･.,，.()（）\-ー]/g, "");
}

const heavyGenreKeywords = [
  "metal",
  "heavy",
  "hard rock",
  "hardcore",
  "metalcore",
  "death",
  "black metal",
  "thrash",
  "doom",
  "grindcore",
  "loud",
  "メタル",
  "ヘヴィ",
  "ヘビー",
  "ハードロック",
  "ハードコア",
  "ラウド",
  "デスメタル",
  "ブラックメタル",
  "スラッシュ",
];
const isHeavyGenre = (genre) =>
  heavyGenreKeywords.some((keyword) => normalizeForMatch(genre).includes(normalizeForMatch(keyword)));

const heavySignalKeywords = [
  "metal",
  "heavy",
  "nwobhm",
  "new wave of british heavy metal",
  "hard rock",
  "hardcore",
  "metalcore",
  "death",
  "black metal",
  "thrash",
  "doom",
  "grindcore",
  "loud",
  "メタル",
  "ヘヴィ",
  "ヘビー",
  "ハードロック",
  "ハードコア",
  "ラウド",
  "デスメタル",
  "ブラックメタル",
  "スラッシュ",
  ...discoveryArtistKeywords,
  "MORBIDFEST",
  "KEEP IT TRUE",
];

function inferSourceType(sourceType, sourceUrl) {
  let host = "";

  try {
    host = new URL(sourceUrl).hostname.toLowerCase();
  } catch {
    return sourceType;
  }

  if (/amass\.jp|heavy-metal-tour\.com|metal100\.com/.test(host)) {
    return "manual";
  }

  if (/eplus\.jp|l-tike\.com|t\.pia\.jp|ticket\.rakuten\.co\.jp/.test(host)) {
    return "ticket";
  }

  if (/clubcitta\.co\.jp|antiknock\.net|zirco-tokyo\.jp|otsukadeepa\.jp|club-quattro\.com/.test(host)) {
    return "venue";
  }

  if (/creativeman\.co\.jp|udo\.jp|hipjpn\.co\.jp|livenationhip\.co\.jp|evp\.jp|smash-jpn\.com/.test(host)) {
    return "promoter";
  }

  if (/x\.com|twitter\.com|instagram\.com/.test(host)) {
    return "sns";
  }

  return sourceType;
}

function buildKnownEvents() {
  return [
    ...publishedEvents.map((event) => ({ ...event, recordType: "published" })),
    ...candidateEvents.map((event) => ({ ...event, recordType: "candidate" })),
  ].map((event) => ({
    id: event.id,
    recordType: event.recordType,
    date: event.date ?? null,
    endDate: event.endDate ?? null,
    prefecture: normalizeForMatch(event.prefecture),
    venue: normalizeForMatch(event.venue),
    artists: event.artists.map((artist) => normalizeForMatch(artist)),
    tourName: normalizeForMatch(event.tourName),
  }));
}

function hasSharedArtist(leftArtists, rightArtists) {
  return leftArtists.some((leftArtist) =>
    rightArtists.some(
      (rightArtist) =>
        leftArtist === rightArtist ||
        (leftArtist.length >= 4 && rightArtist.includes(leftArtist)) ||
        (rightArtist.length >= 4 && leftArtist.includes(rightArtist)),
    ),
  );
}

function isSameVenue(leftVenue, rightVenue) {
  if (!leftVenue || !rightVenue) {
    return false;
  }

  return (
    leftVenue === rightVenue ||
    (leftVenue.length >= 6 && rightVenue.includes(leftVenue)) ||
    (rightVenue.length >= 6 && leftVenue.includes(rightVenue))
  );
}

function findKnownEvent(candidate, knownEvents, summaries) {
  const candidateArtists = candidate.artists.map((artist) => normalizeForMatch(artist));
  const candidatePrefecture = normalizeForMatch(candidate.prefecture);
  const candidateVenue = normalizeForMatch(candidate.venue);
  const candidateLabels = [...candidate.artists, candidate.tourName]
    .map(normalizeForMatch)
    .filter(Boolean);
  const source = summaries.find((summary) =>
    !summary.error && normalizeUrl(summary.url) === normalizeUrl(candidate.sourceUrl),
  );
  const sourceTitle = normalizeForMatch([
    source?.linkTitle,
    source?.title,
    ...(source?.headings ?? []).slice(0, 3),
  ].filter(Boolean).join(" "));

  return knownEvents.find((knownEvent) => {
    const knownTitle = knownEvent.tourName ?? "";
    const candidateTitle = normalizeForMatch(candidate.tourName || source?.title || "");

    // An undated announcement can duplicate a dated event already recorded
    // when the event/festival title itself overlaps, not merely the artist.
    if (!candidate.date) {
      return candidateTitle.length >= 12 &&
        knownTitle.length >= 12 &&
        (knownTitle.includes(candidateTitle) || candidateTitle.includes(knownTitle));
    }

    const knownStart = knownEvent.date;
    const knownEnd = knownEvent.endDate ?? knownStart;
    const datesOverlap = Boolean(
      knownStart && candidate.date >= knownStart && candidate.date <= knownEnd,
    );
    if (!datesOverlap) return false;

    const sameScheduleSlot =
      candidatePrefecture &&
      candidatePrefecture === knownEvent.prefecture &&
      isSameVenue(candidateVenue, knownEvent.venue);
    const titlesClearlyMatch =
      candidateTitle.length >= 8 &&
      knownTitle.length >= 8 &&
      (knownTitle.includes(candidateTitle) || candidateTitle.includes(knownTitle));
    if (sameScheduleSlot && titlesClearlyMatch) return true;

    // Models sometimes omit venue/location for an event already in the
    // calendar. Require the shared artist, overlapping date, and matching
    // event title before treating that incomplete proposal as a duplicate.
    if (
      !candidateVenue &&
      !candidatePrefecture &&
      titlesClearlyMatch &&
      hasSharedArtist(candidateArtists, knownEvent.artists)
    ) return true;

    if (hasSharedArtist(candidateArtists, knownEvent.artists)) {
      if (isSameVenue(candidateVenue, knownEvent.venue)) return true;
      return Boolean(candidatePrefecture && candidatePrefecture === knownEvent.prefecture);
    }

    const sourceNamesKnownPerformer = knownEvent.artists.some((artist) =>
      artist.length >= 4 && sourceTitle.includes(artist),
    );
    // A solo/member page can name a performer whose band is already listed
    // for the same event, even though the candidate uses the band's name.
    return isSameVenue(candidateVenue, knownEvent.venue) && sourceNamesKnownPerformer;
  });
}
function getKnownSummary() {
  const published = publishedEvents.slice(-80).map((event) =>
    [
      event.id,
      event.date,
      event.artists.join(" / "),
      [event.prefecture, event.venue].filter(Boolean).join(" / "),
    ]
      .filter(Boolean)
      .join(" | "),
  );
  const reviewNeeded = candidateEvents
    .filter((candidate) => candidate.reviewStatus === "review_needed")
    .slice(-80)
    .map((candidate) =>
      [
        candidate.id,
        candidate.date ?? "date unknown",
        candidate.artists.join(" / "),
        [candidate.prefecture, candidate.venue].filter(Boolean).join(" / "),
      ]
        .filter(Boolean)
        .join(" | "),
    );

  const knownDomesticArtistMap = new Map();
  for (const event of publishedEvents) {
    if (event.status !== "scheduled" || event.isInternational) continue;
    for (const artist of event.artists) {
      const key = normalizeForMatch(artist);
      const entry = knownDomesticArtistMap.get(key) ?? { artist, genres: new Set() };
      for (const genre of event.genres) entry.genres.add(genre);
      knownDomesticArtistMap.set(key, entry);
    }
  }
  const reviewNeededDomesticArtists = new Set();
  for (const candidate of candidateEvents) {
    if (candidate.reviewStatus !== "review_needed" || candidate.isInternational) continue;
    for (const artist of candidate.artists) reviewNeededDomesticArtists.add(artist);
  }
  const knownDomesticArtists = [...knownDomesticArtistMap.values()]
    .map(({ artist, genres }) => artist + " | " + [...genres].sort().join(", "))
    .sort((left, right) => left.localeCompare(right, "ja"));

  return { published, reviewNeeded, knownDomesticArtists, reviewNeededDomesticArtists: [...reviewNeededDomesticArtists].sort((a, b) => a.localeCompare(b, "ja")) };
}

const lowValueLinkPatterns = [
  /^all$/i,
  /^band$/i,
  /^discography$/i,
  /^dvds?/i,
  /^home$/i,
  /^info$/i,
  /^link$/i,
  /^media$/i,
  /^more$/i,
  /^movie$/i,
  /^music$/i,
  /^news$/i,
  /^profile$/i,
  /^shop$/i,
  /^skip to content$/i,
  /^videos$/i,
  /お問い合わせ/,
  /公式サイト/,
  /オンラインストア/,
  /グッズ|goods/i,
];

const nonEventLinkPatterns = [
  /\/(?:products?|shop|store|goods|merch)(?:\/|[?#]|$)/i,
  /\/(?:videos?|movies?|media|gallery|discography|profile|biography|members?)(?:\/|[?#]|$)/i,
  /\b(?:discography|music videos?|movie list|video list|online store|official shop)\b/i,
  /グッズ|オンラインストア|ディスコグラフィー|動画一覧|映像作品/,
];
const scheduleSignalPattern = /live|schedule|concert|tour|show|festival|ticket|公演|ライブ|日程|ツアー|チケット|受付|発売|\b20\d{2}\b|[0-9]{1,2}[/-][0-9]{1,2}/i;

function isDomesticCandidateArtistEntry(section, entry) {
  const rawPageValue = `${entry.title} ${entry.url}`;
  if (
    lowValueLinkPatterns.some((pattern) => pattern.test(entry.title.trim())) ||
    nonEventLinkPatterns.some((pattern) => pattern.test(rawPageValue)) ||
    !scheduleSignalPattern.test(rawPageValue)
  ) return false;

  const sourceValue = normalizeForMatch(section.sourceName);
  const pageValue = normalizeForMatch(rawPageValue);
  return reviewNeededDomesticCandidateArtistKeywords.some((keyword) =>
    sourceValue.includes(keyword) || pageValue.includes(keyword)
  );
}

function isTrackedScheduleEntry(section, entry) {
  const sourceValue = normalizeForMatch(section.sourceName);
  const pageValue = normalizeForMatch(`${entry.title} ${entry.url}`);
  const rawPageValue = `${entry.title} ${entry.url}`;
  if (
    lowValueLinkPatterns.some((pattern) => pattern.test(entry.title.trim())) ||
    /^(?:new|other|archive|next|previous|詳細|一覧)$/i.test(entry.title.trim()) ||
    nonEventLinkPatterns.some((pattern) => pattern.test(rawPageValue))
  ) return false;

  const matchesKeyword = (keywords, value) => keywords.some((keyword) => {
    const normalizedKeyword = normalizeForMatch(keyword);
    return normalizedKeyword && value.includes(normalizedKeyword);
  });
  const sourceMatchesPriorityArtist = matchesKeyword(priorityArtistKeywords, sourceValue);
  const pageMatchesPriorityArtist = matchesKeyword(priorityArtistKeywords, pageValue);
  const trackedEntityMatch =
    matchesKeyword(scheduledEntityKeywords, sourceValue) ||
    matchesKeyword(scheduledEntityKeywords, pageValue) ||
    sourceMatchesPriorityArtist ||
    pageMatchesPriorityArtist;
  if (!trackedEntityMatch || !scheduleSignalPattern.test(rawPageValue)) return false;

  // An artist page often links unrelated acts' tickets. Keep those links out of
  // that artist's reserve unless the ticket page itself names a tracked artist.
  if (sourceMatchesPriorityArtist && !pageMatchesPriorityArtist) {
    try {
      const hostname = new URL(entry.url).hostname.replace(/^www\./i, "").toLowerCase();
      if (scheduledTicketDomains.includes(hostname)) return false;
    } catch {}
  }

  return true;
}

function scoreResearchEntry(section, entry) {
  const value = `${section.sourceName} ${entry.title} ${entry.url}`;
  const normalizedValue = normalizeForMatch(value);
  const lowerValue = value.toLowerCase();
  let score = 0;

  if (lowValueLinkPatterns.some((pattern) => pattern.test(entry.title.trim()))) {
    score -= 8;
  }

  if (/(20\d{2}|[0-9]{1,2}[/-][0-9]{1,2}|[0-9]{1,2}\/[0-9]{1,2})/.test(value)) {
    score += 5;
  }

  if (/live|tour|show|ticket|公演|開演|開場|受付|発売|来日|チケット/i.test(value)) {
    score += 5;
  }

  // Explicit Japan-tour announcements are high-value discovery signals even
  // when the artist is not already in the watch list. Keep them ahead of
  // generic news pages when the global summary-page budget is reached.
  if (/来日|初来日|japan\s*(?:tour|debut)|日本公演決定/i.test(value)) {
    score += 14;
  }

  if (/eplus|pia|l-tike|ticket|creativeman|udo|smash|evp|hip|swd|official|公式/i.test(value)) {
    score += 3;
  }

  if (section.sourceName.includes("国内広域確認")) {
    score += 6;
  }

  if (normalizeForMatch(section.sourceName).includes("livenationhip")) {
    score += 8;

    if (entry.url.includes("/all-events/")) {
      score += 14;
    }
  }

  if (
    priorityArtistKeywords.some((keyword) =>
      normalizedValue.includes(normalizeForMatch(keyword)),
    )
  ) {
    score += 8;
  }

  if (heavySignalKeywords.some((keyword) => lowerValue.includes(keyword.toLowerCase()))) {
    score += 4;
  }

  const specificEventDatePattern = /(?:20\d{2}[./-]\d{1,2}[./-]\d{1,2}|(?:^|\D)\d{1,2}[./]\d{1,2}(?:\D|$))/;
  if (
    section.sourceName.includes("\u56fd\u5185\u5e83\u57df\u78ba\u8a8d") &&
    isUpcomingRegionalEntry(entry) &&
    !isRegionalScheduleOverview(entry) &&
    specificEventDatePattern.test(entry.title)
  ) {
    score += 12;
  }

  return score;
}

async function fetchHtml(url, referrer = null) {
  if (!(await canFetchUrl(url))) {
    throw new Error("robots.txt disallows this URL or its policy could not be fetched");
  }

  let lastError;

  for (let attempt = 1; attempt <= fetchRetryCount; attempt += 1) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), fetchTimeoutMs);

    try {
      const response = await fetch(url, {
        signal: controller.signal,
        headers: {
          "User-Agent": "MetalsCalendarResearchBot/0.2 (+https://metalscalendar.com)",
          ...(referrer ? { Referer: referrer } : {}),
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      return response.text();
    } catch (error) {
      lastError = error;

      if (attempt >= fetchRetryCount || !isRetryableFetchError(error)) {
        break;
      }

      await delay(getRetryDelay(attempt));
    } finally {
      clearTimeout(timeout);
    }
  }

  const message = lastError instanceof Error ? lastError.message : "fetch failed";
  throw new Error(`${message} after ${fetchRetryCount} attempts`);
}

async function getHanabieLiveApiEvents(url, html) {
  let parsedUrl;
  try {
    parsedUrl = new URL(url);
  } catch {
    return [];
  }

  if (parsedUrl.hostname !== "hanabie.jp" || !/^\/live\/?$/.test(parsedUrl.pathname)) return [];
  const artistCode = html.match(/const\s+artistCode\s*=\s*["']([^"']+)["']/)?.[1];
  if (artistCode !== "hanabie") return [];

  const endpoint = "https://www.sonymusic.co.jp/json/v2/artist/" + artistCode + "/live/start/0/count/100";
  try {
    const jsonp = await fetchHtml(endpoint, url);
    const payloadStart = jsonp.indexOf("(");
    const payloadEnd = jsonp.lastIndexOf(")");
    if (payloadStart < 0 || payloadEnd <= payloadStart) return [];

    const payload = JSON.parse(jsonp.slice(payloadStart + 1, payloadEnd));
    const lookahead = new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    const upcoming = (Array.isArray(payload.items) ? payload.items : []).flatMap((item) =>
      (Array.isArray(item.liveItem) ? item.liveItem : [])
        .filter((live) => {
          const date = String(live.date ?? "").replaceAll(".", "-");
          const area = String(live.area ?? "");
          return datePattern.test(date) && date >= today && date <= lookahead && area.length > 0 && area !== "\u305D\u306E\u4ED6";
        })
        .map((live) => {
          const eventUrl = live.link ? new URL(live.link, "https://www.sonymusic.co.jp").toString() : url;
          const eventName = String(live.tourName || item.tourName || "HANABIE. live");
          const tourInfoHtml = String(item.tourInfo ?? "");
          const billedPerformers = tourInfoHtml.match(/出演\s*[：:]\s*([^<\r\n]+)/)?.[1];
          const confirmedPerformers = billedPerformers
            ? stripTags(billedPerformers).split(/\s*[\/／]\s*/).map((name) => name.trim()).filter(Boolean)
            : [];
          const ticketAndOfficialLinks = [...tourInfoHtml.matchAll(/href=["']([^"']+)["']/gi)]
            .map((match) => decodeHtml(match[1]))
            .filter((href) => /^https?:\/\//i.test(href));
          const eventText = [
            "HANABIE. / \u82B1\u51B7\u3048\u3002 official artist schedule entry",
            eventName,
            billedPerformers ? "Confirmed billed performers: " + stripTags(billedPerformers) : "",
            live.date,
            live.area,
            live.place,
            live.open,
            live.start,
            stripTags(tourInfoHtml),
            ticketAndOfficialLinks.length ? "Official linked URLs: " + ticketAndOfficialLinks.join(" ") : "",
          ].filter(Boolean).join(" | ");
          return { eventUrl, eventName, eventText, confirmedPerformers, primaryArtist: "花冷え。" };
        }),
    );

    console.error("[candidate-collection] source=HANABIE official live api_upcoming=" + upcoming.length);
    return upcoming;
  } catch (error) {
    console.error("[candidate-collection] source=HANABIE official live api_failed=" + (error instanceof Error ? error.message : "fetch failed"));
    return [];
  }
}

const eventContextKeywords = [
  "2026",
  "2027",
  "open",
  "start",
  "ticket",
  "tickets",
  "tour",
  "live",
  "japan",
  "venue",
  "price",
  "sold out",
  "開場",
  "開演",
  "公演",
  "出演",
  "会場",
  "料金",
  "前売",
  "当日",
  "発売",
  "受付",
  "予定枚数",
  "チケット",
  "来日",
  "主催",
  "招聘",
  ...priorityArtistKeywords,
];

function getContextWindow(text, index, windowSize) {
  const start = Math.max(0, index - Math.floor(windowSize / 2));
  const end = Math.min(text.length, index + Math.floor(windowSize / 2));
  const snippet = text.slice(start, end);

  return truncateText(snippet, windowSize);
}

function extractContextSnippets(text, keywords, snippetLimit = maxSnippets, windowSize = snippetCharLimit) {
  const normalizedText = compactText(text);
  const lowerText = normalizedText.toLowerCase();
  const snippets = [];
  const seen = new Set();
  const relevantKeywords = [...new Set(keywords.map(compactText).filter(Boolean))];
  const datePattern = /(?:20\d{2}[./年-]\s?\d{1,2}[./月-]\s?\d{1,2}|20\d{2}\s+\d{1,2}[./]\s?\d{1,2}|\d{1,2}[./月]\s?\d{1,2})/g;
  const allDateMatches = [...normalizedText.matchAll(datePattern)];
  const yearQualifiedDateMatches = allDateMatches.filter((match) => /^20\d{2}/.test(match[0]));
  const dateMatches = yearQualifiedDateMatches.length > 0 ? yearQualifiedDateMatches : allDateMatches;

  for (const match of dateMatches) {
    if (snippets.length >= snippetLimit) {
      break;
    }

    const snippet = getContextWindow(normalizedText, match.index ?? 0, windowSize);
    const key = normalizeForMatch(snippet);

    if (!seen.has(key)) {
      seen.add(key);
      snippets.push(snippet);
    }
  }

  for (const keyword of relevantKeywords) {
    if (snippets.length >= snippetLimit) {
      break;
    }

    const index = lowerText.indexOf(keyword.toLowerCase());

    if (index === -1) {
      continue;
    }

    const snippet = getContextWindow(normalizedText, index, windowSize);
    const key = normalizeForMatch(snippet);

    if (!seen.has(key)) {
      seen.add(key);
      snippets.push(snippet);
    }
  }

  return snippets;
}

function extractRyzmScheduleEntries(html) {
  if (!/ryzm\.jp/i.test(html)) return [];
  const nextData = html.match(/<script\b[^>]*id=["\']__NEXT_DATA__["\'][^>]*>([\s\S]*?)<\/script>/i)?.[1];
  if (!nextData) return [];
  try {
    const payload = JSON.parse(nextData);
    const fetchedData = payload?.props?.pageProps?.data?.fetchedData;
    const siteArtist = compactText(fetchedData?.site?.data?.artist_name ?? "");
    const entries = fetchedData?.live_list?.data;
    if (!Array.isArray(entries)) return [];
    return entries.flatMap((entry) => {
      const date = normalizeDateValue(entry?.event_date);
      const venue = compactText(entry?.venue ?? "");
      const title = compactText(entry?.title ?? "");
      if (!date || !venue || !title) return [];
      const guestArtists = String(entry?.artist ?? "")
        .split(/\r?\n/)
        .map((artist) => compactText(artist.replace(/^w\s*\/\s*/i, "")))
        .filter((artist) => artist && !/^and more\.{0,3}$/i.test(artist));
      const performers = [...new Set([siteArtist, ...guestArtists].filter(Boolean))];
      return [{ date, title, venue, performers }];
    });
  } catch {
    return [];
  }
}

function summarizeHtml(html, pageContext) {
  const title = stripTags(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "");
  const description =
    extractMetaContent(html, "description") || extractMetaContent(html, "og:description");
  const imageUrl = extractMetaContent(html, "og:image");
  const headings = [];

  for (const pattern of [
    /<h1[^>]*>([\s\S]*?)<\/h1>/gi,
    /<h2[^>]*>([\s\S]*?)<\/h2>/gi,
    /<h3[^>]*>([\s\S]*?)<\/h3>/gi,
  ]) {
    let match;
    while ((match = pattern.exec(html)) !== null) {
      const text = stripTags(match[1]);
      if (text && !headings.includes(text)) {
        headings.push(text);
      }
      if (headings.length >= 12) {
        break;
      }
    }
  }

  const bodyText = stripTags(html);
  const ryzmScheduleEntries = extractRyzmScheduleEntries(html);
  const ryzmScheduleText = ryzmScheduleEntries.map((entry) =>
    "Official schedule entry: date=" + entry.date + "; title=" + entry.title + "; venue=" + entry.venue + "; performers=" + entry.performers.join(" / "),
  ).join("\n");
  const scopeEvidence = [];
  const scopeSignalPattern = /お笑い芸人|お笑い|漫才|プロ野球|野球解説者|球団|マスコットキャラクター|ポップ[\s・･-]*(?:ロック|ス)?|k[\s-]?pop|j[\s-]?pop|pop(?:[ -]?rock)?|girl group|boy band|アイドル|ガール(?:ズ)?グループ/gi;
  let scopeSignalMatch;
  while ((scopeSignalMatch = scopeSignalPattern.exec(bodyText)) !== null && scopeEvidence.length < 8) {
    scopeEvidence.push(getContextWindow(bodyText, scopeSignalMatch.index, 600));
  }
  const summary = {
    title,
    description,
    imageUrl,
    headings: headings.slice(0, isCompactPrompt ? 8 : 12),
    scopeEvidence,
  };

  if (!isCompactPrompt) {
    return {
      ...summary,
      bodyText: [bodyText.slice(0, bodyCharLimit), ryzmScheduleText].filter(Boolean).join("\n"),
      ryzmScheduleEntries,
    };
  }

  const trackedScheduleSnippetLimit = Math.max(maxSnippets, Math.min(20, maxSnippets * 3));
  const snippets = extractContextSnippets(
    bodyText,
    [pageContext.sourceName, pageContext.linkTitle, ...eventContextKeywords],
    isTrackedScheduleEntry(pageContext, { title: pageContext.linkTitle, url: pageContext.url })
      ? trackedScheduleSnippetLimit
      : maxSnippets,
    isTrackedScheduleEntry(pageContext, { title: pageContext.linkTitle, url: pageContext.url })
      ? Math.max(snippetCharLimit, 360)
      : snippetCharLimit,
  );

  return {
    ...summary,
    text: [
      snippets.length > 0 ? snippets.join("\n") : truncateText(bodyText, bodyCharLimit),
      ryzmScheduleText,
    ].filter(Boolean).join("\n"),
    ryzmScheduleEntries,
  };
}

function parseRegionalEntryPeriod(title, referenceDate) {
  const dateMatch = title.match(/(20\d{2})\s*(?:[./-]|年)\s*(\d{1,2})(?:\s*(?:[./月-])\s*(\d{1,2})日?)?/);
  const currentYear = Number(referenceDate.slice(0, 4));
  const currentMonth = Number(referenceDate.slice(5, 7));

  if (dateMatch) {
    const year = Number(dateMatch[1]);
    const month = Number(dateMatch[2]);
    const day = dateMatch[3] ? Number(dateMatch[3]) : null;
    const daysInMonth = month >= 1 && month <= 12 ? new Date(Date.UTC(year, month, 0)).getUTCDate() : 0;
    if (month < 1 || month > 12 || (day !== null && (day < 1 || day > daysInMonth))) return null;
    const start = `${year}-${String(month).padStart(2, "0")}-${String(day ?? 1).padStart(2, "0")}`;
    const endDay = day ?? daysInMonth;
    const end = `${year}-${String(month).padStart(2, "0")}-${String(endDay).padStart(2, "0")}`;
    return { start, end, granularity: day === null ? "month" : "day" };
  }

  const monthDayMatch = title.match(/(?:^|\D)(\d{1,2})\s*[./月]\s*(\d{1,2})(?:日)?/);
  if (monthDayMatch) {
    const month = Number(monthDayMatch[1]);
    const day = Number(monthDayMatch[2]);
    if (month < 1 || month > 12 || day < 1 || day > new Date(Date.UTC(currentYear, month, 0)).getUTCDate()) return null;
    let year = currentYear;
    let date = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    if (date < referenceDate) {
      year += 1;
      date = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    }
    return { start: date, end: date, granularity: "day" };
  }

  const monthOnlyMatch = title.match(/(?:^|\D)(\d{1,2})月/);
  if (monthOnlyMatch) {
    const month = Number(monthOnlyMatch[1]);
    if (month < 1 || month > 12) return null;
    const year = month < currentMonth ? currentYear + 1 : currentYear;
    const start = `${year}-${String(month).padStart(2, "0")}-01`;
    const endDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
    const end = `${year}-${String(month).padStart(2, "0")}-${String(endDay).padStart(2, "0")}`;
    return { start, end, granularity: "month" };
  }

  return null;
}

function parseRegionalUrlPeriod(url) {
  try {
    const parsedUrl = new URL(url);
    const queryDateValue = ["date", "start", "start_date", "startDate", "be", "from"]
      .map((key) => parsedUrl.searchParams.get(key))
      .find((value) => value && /20\d{2}[./-]\d{1,2}[./-]\d{1,2}/.test(value));
    const queryDate = queryDateValue?.match(/(20\d{2})[./-](\d{1,2})[./-](\d{1,2})/);
    if (queryDate) {
      const year = Number(queryDate[1]);
      const month = Number(queryDate[2]);
      const day = Number(queryDate[3]);
      const daysInMonth = month >= 1 && month <= 12 ? new Date(Date.UTC(year, month, 0)).getUTCDate() : 0;
      if (day >= 1 && day <= daysInMonth) {
        const date = String(year) + "-" + String(month).padStart(2, "0") + "-" + String(day).padStart(2, "0");
        return { start: date, end: date, granularity: "day" };
      }
    }

    const year = Number(parsedUrl.searchParams.get("year") || parsedUrl.searchParams.get("y"));
    const month = Number(parsedUrl.searchParams.get("month") || parsedUrl.searchParams.get("m"));
    if (year >= 2000 && month >= 1 && month <= 12) {
      const start = String(year) + "-" + String(month).padStart(2, "0") + "-01";
      const endDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
      const end = String(year) + "-" + String(month).padStart(2, "0") + "-" + String(endDay).padStart(2, "0");
      return { start, end, granularity: "month" };
    }

    const scheduleMonth = decodeURIComponent(parsedUrl.pathname).match(/\/events\/date\/(20\d{2})\/(\d{1,2})(?:\/|$)/);
    if (scheduleMonth) {
      const scheduleYear = Number(scheduleMonth[1]);
      const scheduleMonthNumber = Number(scheduleMonth[2]);
      if (scheduleMonthNumber >= 1 && scheduleMonthNumber <= 12) {
        const start = String(scheduleYear) + "-" + String(scheduleMonthNumber).padStart(2, "0") + "-01";
        const endDay = new Date(Date.UTC(scheduleYear, scheduleMonthNumber, 0)).getUTCDate();
        const end = String(scheduleYear) + "-" + String(scheduleMonthNumber).padStart(2, "0") + "-" + String(endDay).padStart(2, "0");
        return { start, end, granularity: "month" };
      }
    }
  } catch {
    return null;
  }

  return null;
}

function getRegionalEntryPeriod(entry, referenceDate) {
  return parseRegionalEntryPeriod(entry.title, referenceDate) || parseRegionalUrlPeriod(entry.url);
}

function isRegionalScheduleOverview(entry) {
  return /schedule|スケジュール|\blive\b|公演スケジュール|近日|カレンダー|公演日/i.test(entry.title + " " + entry.url);
}

function isUpcomingRegionalEntry(entry) {
  const value = `${entry.title} ${entry.url}`;
  if (/archive|history|過去|アーカイブ/i.test(value)) return false;

  const linkedYears = [...value.matchAll(/20\d{2}/g)].map((match) => Number(match[0]));
  const currentYear = Number(today.slice(0, 4));
  if (linkedYears.length > 0 && linkedYears.every((year) => year < currentYear)) return false;

  const period = getRegionalEntryPeriod(entry, today);
  const lookahead = new Date(`${today}T00:00:00Z`);
  lookahead.setUTCDate(lookahead.getUTCDate() + 90);
  const lookaheadDate = lookahead.toISOString().slice(0, 10);

  if (period) {
    const isStillUpcoming = period.granularity === "month" ? period.end > today : period.end >= today;
    return isStillUpcoming && period.start <= lookaheadDate;
  }

  return isRegionalScheduleOverview(entry);
}

async function buildPageSummaries(sections) {
  const summaries = [];
  const seenUrls = new Set();
  const sourceCounts = new Map();
  const entries = sections
    .flatMap((section, sectionIndex) =>
      section.entries.map((entry, entryIndex) => ({
        section,
        entry,
        sectionIndex,
        entryIndex,
        score: scoreResearchEntry(section, entry),
      })),
    )
    .filter((item) => item.score > 0)
    .sort(
      (left, right) =>
        right.score - left.score ||
        left.sectionIndex - right.sectionIndex ||
        left.entryIndex - right.entryIndex,
    );
  const selections = [];
  const priorityArtistSourcePageBudget = Math.min(4, Math.ceil(maxTotalPages / 10));
  const trackedSchedulePageBudget = Math.min(8, Math.ceil(maxTotalPages / 4));
  const domesticCandidatePageBudget = Math.min(8, Math.ceil(maxTotalPages / 5));
  const monthlyScheduleEntries = entries
    .filter((item) =>
      item.section.sourceName.includes("\u56fd\u5185\u5e83\u57df\u78ba\u8a8d") &&
      item.entry.title.toLowerCase().includes("official monthly schedule"),
    )
    .sort((left, right) => {
      const leftPeriod = getRegionalEntryPeriod(left.entry, today);
      const rightPeriod = getRegionalEntryPeriod(right.entry, today);
      return (leftPeriod?.start ?? "9999-12-31").localeCompare(rightPeriod?.start ?? "9999-12-31") ||
        left.sectionIndex - right.sectionIndex;
    });

  for (const item of monthlyScheduleEntries.slice(0, Math.min(4, maxTotalPages))) {
    if (selections.length >= maxTotalPages || seenUrls.has(item.entry.url)) continue;
    const sourceCount = sourceCounts.get(item.section.sourceName) ?? 0;
    if (sourceCount >= pageLimitForSource(item.section.sourceName)) continue;

    seenUrls.add(item.entry.url);
    sourceCounts.set(item.section.sourceName, sourceCount + 1);
    selections.push({ ...item, selectionReason: "monthly-schedule-reserve" });
  }

  for (const section of sections) {
    if (!section.sourceName.includes("国内広域確認")) continue;

    const isGipSchedule = normalizeForMatch(section.sourceName).includes("gipschedule");
    const regionalEntries = entries
      .filter((item) => item.section === section && isUpcomingRegionalEntry(item.entry) && !seenUrls.has(item.entry.url))
      .sort((left, right) => {
        const leftPeriod = getRegionalEntryPeriod(left.entry, today);
        const rightPeriod = getRegionalEntryPeriod(right.entry, today);
        const getPageType = (item, period) => {
          if (period?.granularity === "month") return 0;
          if (!period && isRegionalScheduleOverview(item.entry)) return 1;
          return 2;
        };
        const typeDifference = getPageType(left, leftPeriod) - getPageType(right, rightPeriod);
        const relevanceDifference = isGipSchedule ? right.score - left.score : 0;
        const leftDate = leftPeriod ? (leftPeriod.start < today ? today : leftPeriod.start) : "9999-12-31";
        const rightDate = rightPeriod ? (rightPeriod.start < today ? today : rightPeriod.start) : "9999-12-31";
        return typeDifference || relevanceDifference || leftDate.localeCompare(rightDate) || right.score - left.score || left.entryIndex - right.entryIndex;
      });
    const regionalEntry = isGipSchedule && regionalEntries.length > 1
      ? regionalEntries[collectionSlotIndex % regionalEntries.length]
      : regionalEntries[0];

    if (!regionalEntry || selections.length >= maxTotalPages) continue;
    const sourceCount = sourceCounts.get(section.sourceName) ?? 0;
    if (sourceCount >= pageLimitForSource(section.sourceName)) continue;

    seenUrls.add(regionalEntry.entry.url);
    sourceCounts.set(section.sourceName, sourceCount + 1);
    selections.push({ ...regionalEntry, selectionReason: "regional-reserve" });
  }

  const priorityArtistSourcesByName = new Map(
    priorityArtistSources
      .filter((source) => source.type === "band_official")
      .map((source) => [source.name, source]),
  );
  const priorityArtistSectionIndexes = sections
    .map((section, sectionIndex) => ({ section, sectionIndex }))
    .filter(({ section }) => priorityArtistSourcesByName.has(section.sourceName))
    .filter(({ section, sectionIndex }) => entries.some((item) =>
      item.sectionIndex === sectionIndex && isTrackedScheduleEntry(section, item.entry),
    ))
    .map(({ sectionIndex }) => sectionIndex);
  if (priorityArtistSectionIndexes.length && priorityArtistSourcePageBudget > 0) {
    const firstSection = (collectionSlotIndex * priorityArtistSourcePageBudget) % priorityArtistSectionIndexes.length;
    for (let offset = 0, reserved = 0; offset < priorityArtistSectionIndexes.length && reserved < priorityArtistSourcePageBudget; offset += 1) {
      if (selections.length >= maxTotalPages) break;
      const sectionIndex = priorityArtistSectionIndexes[(firstSection + offset) % priorityArtistSectionIndexes.length];
      const section = sections[sectionIndex];
      const source = priorityArtistSourcesByName.get(section.sourceName);
      const sourceUrl = normalizeUrl(source.url);
      const candidates = entries.filter((item) =>
        item.sectionIndex === sectionIndex &&
        !seenUrls.has(item.entry.url) &&
        isTrackedScheduleEntry(section, item.entry),
      );
      const item = candidates.find((candidate) => normalizeUrl(candidate.entry.url) === sourceUrl) ?? candidates[0];
      if (!item) continue;
      const sourceCount = sourceCounts.get(section.sourceName) ?? 0;
      if (sourceCount >= pageLimitForSource(section.sourceName)) continue;
      seenUrls.add(item.entry.url);
      sourceCounts.set(section.sourceName, sourceCount + 1);
      selections.push({ ...item, selectionReason: "priority-artist-source-reserve" });
      reserved += 1;
    }
  }

  const trackedEntriesBySection = new Map();
  for (const item of entries) {
    if (!isTrackedScheduleEntry(item.section, item.entry)) continue;
    const items = trackedEntriesBySection.get(item.sectionIndex) ?? [];
    items.push(item);
    trackedEntriesBySection.set(item.sectionIndex, items);
  }
  const trackedSectionIndexes = [...trackedEntriesBySection.keys()].sort((a, b) => a - b);
  if (trackedSectionIndexes.length && trackedSchedulePageBudget > 0) {
    const firstSection = (collectionSlotIndex * trackedSchedulePageBudget) % trackedSectionIndexes.length;
    for (let offset = 0, reserved = 0; offset < trackedSectionIndexes.length && reserved < trackedSchedulePageBudget; offset += 1) {
      if (selections.length >= maxTotalPages) break;
      const sectionIndex = trackedSectionIndexes[(firstSection + offset) % trackedSectionIndexes.length];
      const item = trackedEntriesBySection.get(sectionIndex)
        .filter((candidate) => {
          const count = sourceCounts.get(candidate.section.sourceName) ?? 0;
          return !seenUrls.has(candidate.entry.url) && count < pageLimitForSource(candidate.section.sourceName);
        })
        .sort((left, right) =>
          scoreResearchEntry(right.section, right.entry) - scoreResearchEntry(left.section, left.entry) ||
          left.entryIndex - right.entryIndex,
        )[0];
      if (!item) continue;
      seenUrls.add(item.entry.url);
      sourceCounts.set(item.section.sourceName, (sourceCounts.get(item.section.sourceName) ?? 0) + 1);
      selections.push({ ...item, selectionReason: "scheduled-entity-reserve" });
      reserved += 1;
    }
  }

  const candidateEntriesBySection = new Map();
  for (const item of entries) {
    if (!isDomesticCandidateArtistEntry(item.section, item.entry)) continue;
    const items = candidateEntriesBySection.get(item.sectionIndex) ?? [];
    items.push(item);
    candidateEntriesBySection.set(item.sectionIndex, items);
  }
  const candidateSectionIndexes = [...candidateEntriesBySection.keys()].sort((a, b) => a - b);
  if (candidateSectionIndexes.length && domesticCandidatePageBudget > 0) {
    const firstSection = (collectionSlotIndex * domesticCandidatePageBudget) % candidateSectionIndexes.length;
    for (let offset = 0, reserved = 0; offset < candidateSectionIndexes.length && reserved < domesticCandidatePageBudget; offset += 1) {
      if (selections.length >= maxTotalPages) break;
      const sectionIndex = candidateSectionIndexes[(firstSection + offset) % candidateSectionIndexes.length];
      const item = candidateEntriesBySection.get(sectionIndex).filter((candidate) => {
        const count = sourceCounts.get(candidate.section.sourceName) ?? 0;
        return !seenUrls.has(candidate.entry.url) && count < pageLimitForSource(candidate.section.sourceName);
      }).sort((left, right) => scoreResearchEntry(right.section, right.entry) - scoreResearchEntry(left.section, left.entry) || left.entryIndex - right.entryIndex)[0];
      if (!item) continue;
      seenUrls.add(item.entry.url);
      sourceCounts.set(item.section.sourceName, (sourceCounts.get(item.section.sourceName) ?? 0) + 1);
      selections.push({ ...item, selectionReason: "domestic-candidate-artist-reserve" });
      reserved += 1;
    }
  }

  const visitingAnnouncementBudget = Math.min(4, Math.floor(maxTotalPages / 8));
  const visitingAnnouncements = selectVisitingAnnouncementEntries(entries, {
    budget: visitingAnnouncementBudget,
    seenUrls,
    sourceCounts,
    pageLimitForSource,
  });
  for (const item of visitingAnnouncements) {
    if (selections.length >= maxTotalPages) break;
    seenUrls.add(item.entry.url);
    sourceCounts.set(item.section.sourceName, (sourceCounts.get(item.section.sourceName) ?? 0) + 1);
    selections.push({ ...item, selectionReason: "visiting-announcement-reserve" });
  }

  for (const item of entries) {
    if (selections.length >= maxTotalPages) break;
    const sourceCount = sourceCounts.get(item.section.sourceName) ?? 0;
    if (sourceCount >= pageLimitForSource(item.section.sourceName) || seenUrls.has(item.entry.url)) continue;

    seenUrls.add(item.entry.url);
    sourceCounts.set(item.section.sourceName, sourceCount + 1);
    selections.push({ ...item, selectionReason: "score" });
  }

  for (const { section, entry, selectionReason } of selections) {
    try {
      const html = await fetchHtml(entry.url);
      summaries.push({
        sourceName: section.sourceName,
        url: entry.url,
        linkTitle: entry.title,
        selectionReason,
        ...summarizeHtml(html, {
          sourceName: section.sourceName,
          linkTitle: entry.title,
          url: entry.url,
        }),
      });

      const hanabieEvents = await getHanabieLiveApiEvents(entry.url, html);
      for (const event of hanabieEvents) {
        summaries.push({
          sourceName: section.sourceName,
          url: event.eventUrl,
          linkTitle: event.eventName,
          selectionReason: "official-schedule-api",
          confirmedPerformers: event.confirmedPerformers,
          primaryArtist: event.primaryArtist,
          title: event.eventName,
          description: "",
          headings: [event.eventName],
          ...(isCompactPrompt ? { text: event.eventText } : { bodyText: event.eventText }),
        });
      }
    } catch (error) {
      summaries.push({
        sourceName: section.sourceName,
        url: entry.url,
        linkTitle: entry.title,
        selectionReason,
        error: error instanceof Error ? error.message : "fetch failed",
      });
    }

    await delay(1200);
  }

  return summaries;
}

function extractJsonObject(value) {
  const trimmed = value.trim();

  try {
    return JSON.parse(trimmed);
  } catch {
    const start = trimmed.indexOf("{");
    const end = trimmed.lastIndexOf("}");

    if (start === -1 || end === -1 || end <= start) {
      throw new SyntaxError("LLM response did not contain JSON");
    }

    return JSON.parse(trimmed.slice(start, end + 1));
  }
}

function toNullableString(value) {
  if (value === null || value === undefined) {
    return null;
  }

  const text = String(value).trim();
  return text.length > 0 ? text : null;
}

function normalizeDateValue(value) {
  const text = toNullableString(value);
  return text && datePattern.test(text) ? text : null;
}

function normalizePriceValue(value) {
  if (typeof value === "number" && Number.isFinite(value) && value >= 0) {
    return value;
  }

  const text = toNullableString(value);
  if (!text) {
    return undefined;
  }

  const normalizedText = text.replace(/[¥￥,円\s]/g, "");
  const price = Number(normalizedText);

  return Number.isFinite(price) && price >= 0 ? price : undefined;
}

function candidateAuditLabel(candidate, inputSourceName = null) {
  const safe = (value, maxLength = 120) => String(value ?? "")
    .replace(/@/g, "＠")
    .replace(/[\r\n|]+/g, " / ")
    .slice(0, maxLength);
  const artists = Array.isArray(candidate.artists) ? candidate.artists.join(" / ") : "";
  return safe(candidate.id || "candidate") +
    " [artists=" + safe(artists) +
    "; date=" + safe(candidate.date || "unknown", 24) +
    "; source=" + safe(inputSourceName || candidate.sourceName || "unknown", 80) +
    "; model_source=" + safe(candidate.modelSourceName || candidate.sourceName || "unknown", 80) + "]";
}

function normalizeCandidate(candidate, knownIds, knownCandidateIds, knownPublishedIds, knownEvents, summaries, exclusions) {
  const modelArtists = Array.isArray(candidate.artists)
    ? candidate.artists.map((artist) => String(artist).trim()).filter(Boolean)
    : [];
  const sourceUrl = normalizeUrl(toNullableString(candidate.sourceUrl) ?? "");
  const sourceSummary = summaries.find((summary) =>
    !summary.error && normalizeUrl(summary.url) === sourceUrl,
  );
  const canonicalSourceArtist = sourceSummary?.primaryArtist;
  const artists = modelArtists.map((artist) =>
    canonicalSourceArtist && ["HANABIE.", "HANABIE", "花冷え。"].includes(artist) ? canonicalSourceArtist : artist,
  );
  const artistKeys = new Set(artists.map((artist) => normalizeForMatch(artist)));
  const supplementedPerformers = [];
  for (const performer of sourceSummary?.confirmedPerformers ?? []) {
    const key = normalizeForMatch(performer);
    if (!key || artistKeys.has(key)) continue;
    artists.push(performer);
    artistKeys.add(key);
    supplementedPerformers.push(performer);
  }

  if (artists.length === 0 || !sourceUrl) {
    exclusions.invalid += 1;
    return null;
  }

  const rawDate = toNullableString(candidate.date);
  const date = normalizeDateValue(rawDate);
  const numberedEntry = date
    ? splitPendingNumberedLiveEntries(sourceSummary ?? {}).find((entry) => entry.numberedLiveDate === date)
    : null;
  if (numberedEntry) {
    modelArtists.splice(0, modelArtists.length, numberedEntry.numberedLiveArtist);
    artists.splice(0, artists.length, numberedEntry.numberedLiveArtist);
  }
  const endDate = normalizeDateValue(candidate.endDate);
  const prefecture = normalizeJapanesePrefecture(candidate.prefecture);
  const rawVenue = toNullableString(candidate.venue);
  const venue = numberedEntry ? null : rawVenue && !/^(?:未明|不明|未定|未確認|unknown|tbd)$/i.test(rawVenue)
    ? rawVenue
    : null;
  const sourceRyzmEvents = sourceSummary?.ryzmScheduleEntries ?? [];
  const sameDateRyzmEvents = sourceRyzmEvents.filter((event) => event.date === date);
  const ryzmEvent = sameDateRyzmEvents.length === 1
    ? sameDateRyzmEvents[0]
    : sameDateRyzmEvents.find((event) => normalizeForMatch(event.venue) === normalizeForMatch(venue));
  if (sourceRyzmEvents.length && !ryzmEvent) return null;
  if (ryzmEvent) artists.splice(0, artists.length, ...ryzmEvent.performers);
  const normalizedVenue = ryzmEvent?.venue ?? venue;
  const knownVenuePrefecture = normalizedVenue
    ? publishedEvents.find((event) => normalizeForMatch(event.venue) === normalizeForMatch(normalizedVenue))?.prefecture ?? null
    : null;
  const normalizedPrefecture = numberedEntry
    ? numberedEntry.numberedLivePrefecture
    : ryzmEvent ? knownVenuePrefecture : prefecture;
  const normalizedTourName = numberedEntry
    ? numberedEntry.numberedLiveTitle
    : ryzmEvent?.title ?? toNullableString(candidate.tourName);
  const registeredRyzmArtist = ryzmEvent?.performers[0];
  const registeredRyzmGenres = registeredRyzmArtist
    ? [...new Set(publishedEvents
        .filter((event) => event.status === "scheduled" && !event.isInternational &&
          event.artists.some((artist) => normalizeForMatch(artist) === normalizeForMatch(registeredRyzmArtist)))
        .flatMap((event) => event.genres))]
    : [];
  const candidateGenres = Array.isArray(candidate.genres) && candidate.genres.length > 0
    ? candidate.genres.map((genre) => String(genre).trim()).filter(Boolean)
    : ["ジャンル未確認"];
  const normalizedGenres = ryzmEvent && registeredRyzmGenres.length
    ? registeredRyzmGenres
    : candidateGenres;
  const primaryArtist = artists[0];
  const baseId = [
    slugify(primaryArtist) || "candidate",
    date ?? "undated",
    slugify(normalizedPrefecture ?? normalizedVenue ?? "") || shortHash(sourceUrl),
  ].join("-");
  const id = `${baseId}-${shortHash([sourceUrl, date ?? "", normalizedVenue ?? "", artists.join("|"), normalizedTourName ?? ""].join("::"))}`;

  if (knownIds.has(id)) {
    exclusions.duplicate += 1;
    if (knownCandidateIds.has(id)) exclusions.existingCandidateDuplicate += 1;
    else if (knownPublishedIds.has(id)) exclusions.publishedDuplicate += 1;
    else exclusions.sameRunDuplicate += 1;
    if (exclusions.duplicateExamples.length < 12) {
      exclusions.duplicateExamples.push({
        id,
        artists: [...artists],
        date,
        sourceName: sourceSummary?.sourceName ?? null,
        modelSourceName: toNullableString(candidate.sourceName),
      });
    }
    return null;
  }

  const requestedSourceType =
    candidate.sourceType === "promoter" ||
    candidate.sourceType === "venue" ||
    candidate.sourceType === "band_official" ||
    candidate.sourceType === "ticket" ||
    candidate.sourceType === "sns"
      ? candidate.sourceType
      : "manual";
  const sourceName = toNullableString(candidate.sourceName) ?? "Automated research";
  const sourceType = inferSourceType(requestedSourceType, sourceUrl);
  const isDiscovery = sourceType === "manual";
  const confidence =
    candidate.confidence === "high" ||
    candidate.confidence === "medium" ||
    candidate.confidence === "low"
      ? candidate.confidence
      : "medium";
  const normalizedCandidate = {
    id,
    artists,
    tourName: normalizedTourName,
    date,
    endDate,
    prefecture: normalizedPrefecture,
    venue: normalizedVenue,
    genres: normalizedGenres,
    isInternational: candidate.isInternational === true,
    ticketUrl: !numberedEntry && candidate.ticketUrl ? normalizeUrl(String(candidate.ticketUrl)) : null,
    ticketLinks: numberedEntry ? undefined : Array.isArray(candidate.ticketLinks)
      ? candidate.ticketLinks
          .map((ticketLink) => ({
            provider: toNullableString(ticketLink.provider) ?? "other",
            url: ticketLink.url ? normalizeUrl(String(ticketLink.url)) : null,
            affiliateUrl: ticketLink.affiliateUrl
              ? normalizeUrl(String(ticketLink.affiliateUrl))
              : null,
            price: normalizePriceValue(ticketLink.price),
            saleStartsAt: normalizeDateValue(ticketLink.saleStartsAt),
            saleStatus:
              ticketLink.saleStatus === "on_sale" ||
              ticketLink.saleStatus === "presale" ||
              ticketLink.saleStatus === "sold_out" ||
              ticketLink.saleStatus === "not_started" ||
              ticketLink.saleStatus === "unknown"
                ? ticketLink.saleStatus
                : "unknown",
            saleEndsAt: normalizeDateValue(ticketLink.saleEndsAt),
            priority: Number.isInteger(ticketLink.priority) ? ticketLink.priority : undefined,
          }))
          .filter((ticketLink) => ticketLink.url)
      : undefined,
    officialUrl: candidate.officialUrl
      ? normalizeUrl(String(candidate.officialUrl))
      : null,
    imageUrl: candidate.imageUrl ? normalizeUrl(String(candidate.imageUrl), sourceUrl) : null,
    organizerName: toNullableString(candidate.organizerName),
    organizerUrl: candidate.organizerUrl
      ? normalizeUrl(String(candidate.organizerUrl), sourceUrl)
      : null,
    sourceUrl,
    sourceType,
    sourceName,
    confidence: numberedEntry ? "low" : isDiscovery && confidence === "high" ? "medium" : confidence,
    eventStatus:
      candidate.eventStatus === "cancelled" || candidate.eventStatus === "postponed"
        ? candidate.eventStatus
        : "scheduled",
    reviewStatus: "review_needed",
    reviewNotes: [
      numberedEntry
        ? "Open-weight候補生成（番号付き公式予定・補正）: 公式日程で" + numberedEntry.numberedLiveTitle + "、" + date + "を確認。開催地表示: " + (numberedEntry.numberedLivePrefecture ?? "不明") + "。会場・共演者・開演時刻・チケット情報は未発表。"
        : toNullableString(candidate.reviewNotes) ?? "自動候補生成。人間の確認が必要。",
      supplementedPerformers.length
        ? "Open-weight候補生成で共演者が抜けたため、公式出演欄から補完: " + supplementedPerformers.join(" / ")
        : null,
      canonicalSourceArtist && modelArtists.some((artist) => artist !== canonicalSourceArtist && ["HANABIE.", "HANABIE", "花冷え。"].includes(artist))
        ? "Open-weight候補生成で同一アーティストの別名重複があったため、公式アーティスト名に統一"
        : null,
    ].filter(Boolean).join(" "),
    collectedAt: today,
    reviewedAt: null,
  };

  if (
    sourceType === "manual" &&
    !heavySignalKeywords.some((keyword) =>
      [
        ...normalizedCandidate.artists,
        normalizedCandidate.tourName ?? "",
        normalizedCandidate.sourceName,
        normalizedCandidate.reviewNotes,
      ].some((value) => value.toLowerCase().includes(keyword.toLowerCase())),
    )
  ) {
    normalizedCandidate.confidence = "low";
    normalizedCandidate.reviewNotes =
      "対象範囲要確認：固定ジャンル語だけでは範囲を判断しないため、イベントの趣旨・出演者の文脈を人間が確認してください。 " +
      normalizedCandidate.reviewNotes;
  }

  const matchedKnownEvent = findKnownEvent(normalizedCandidate, knownEvents, summaries);
  if (matchedKnownEvent) {
    exclusions.duplicate += 1;
    if (matchedKnownEvent.recordType === "candidate") exclusions.existingCandidateDuplicate += 1;
    else if (matchedKnownEvent.recordType === "published") exclusions.publishedDuplicate += 1;
    else exclusions.sameRunDuplicate += 1;
    if (exclusions.duplicateExamples.length < 12) {
      exclusions.duplicateExamples.push({
        id: normalizedCandidate.id,
        artists: [...normalizedCandidate.artists],
        date: normalizedCandidate.date,
        sourceName: sourceSummary?.sourceName ?? normalizedCandidate.sourceName,
        modelSourceName: toNullableString(candidate.sourceName),
      });
    }
    return null;
  }

  return normalizedCandidate;
}

function isLoopbackUrl(value) {
  try {
    const hostname = new URL(value).hostname;
    return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "[::1]";
  } catch {
    return false;
  }
}

async function readChatCompletionStream(response) {
  if (!response.body) {
    throw new Error("Candidate LLM response stream was empty");
  }

  const decoder = new TextDecoder();
  let buffer = "";
  let content = "";

  function readLine(line) {
    if (!line.startsWith("data:")) return;
    const data = line.slice(5).trim();
    if (!data || data === "[DONE]") return;
    const chunk = JSON.parse(data);
    const delta = chunk?.choices?.[0]?.delta?.content;
    if (typeof delta === "string") content += delta;
  }

  for await (const chunk of response.body) {
    buffer += decoder.decode(chunk, { stream: true });

    let newlineIndex = buffer.indexOf("\n");
    while (newlineIndex !== -1) {
      const line = buffer.slice(0, newlineIndex).replace(/\r$/, "");
      buffer = buffer.slice(newlineIndex + 1);

      readLine(line);

      newlineIndex = buffer.indexOf("\n");
    }
  }
  buffer += decoder.decode();
  if (buffer.trim()) readLine(buffer.replace(/\r$/, ""));

  if (content.trim().length === 0) {
    throw new Error("Candidate LLM response was empty");
  }

  return content;
}

async function sendChatCompletionRequest(url, options) {
  if (!isLoopbackUrl(url)) {
    const response = await fetch(url, options);
    return {
      ok: response.ok,
      status: response.status,
      body: response.body,
      cleanup: () => {},
    };
  }

  const parsedUrl = new URL(url);
  const request = (parsedUrl.protocol === "https:" ? httpsRequest : httpRequest)(parsedUrl, {
    method: options.method,
    headers: options.headers,
  });
  const onAbort = () => request.destroy(options.signal.reason);
  if (options.signal.aborted) {
    onAbort();
  } else {
    options.signal.addEventListener("abort", onAbort, { once: true });
  }

  return new Promise((resolve, reject) => {
    request.once("response", (incoming) => {
      resolve({
        ok: incoming.statusCode >= 200 && incoming.statusCode < 300,
        status: incoming.statusCode,
        body: incoming,
        cleanup: () => options.signal.removeEventListener("abort", onAbort),
      });
    });
    request.once("error", (error) => {
      options.signal.removeEventListener("abort", onAbort);
      reject(error);
    });
    request.end(options.body);
  });
}

function discardResponseBody(body) {
  if (typeof body?.destroy === "function") {
    body.destroy();
  } else if (typeof body?.cancel === "function") {
    void body.cancel().catch(() => {});
  }
}

async function stopLocalModelAfterTimeout(modelToStop = model) {
  const cli = process.env.OLLAMA_CLI_PATH || "ollama";
  console.error("[candidate-collection] stage=llm_runner_stop status=start model=" + modelToStop);

  try {
    await runFile(cli, ["stop", modelToStop], { timeout: 30_000 });
    console.error("[candidate-collection] stage=llm_runner_stop status=complete model=" + modelToStop);
  } catch (error) {
    console.error(
      "[candidate-collection] stage=llm_runner_stop status=failed model=" +
        modelToStop + " error=" + (error instanceof Error ? error.name : "unknown"),
    );
  }
}

function buildCandidateReviewPrompt(candidate, summaries, knownArtistNames) {
  const artistNames = Array.isArray(candidate?.artists) ? candidate.artists : [];
  const exactUrl = normalizeUrl(candidate?.sourceUrl || "");
  const matchingSummaries = summaries
    .filter((summary) => {
      if (exactUrl && normalizeUrl(summary.url || "") === exactUrl) return true;
      const content = [summary.title, summary.linkTitle, summary.text, summary.bodyText].join(" ");
      return artistNames.some((artist) =>
        normalizeForMatch(content).includes(normalizeForMatch(String(artist))) &&
        (!candidate.date || content.includes(candidate.date)),
      );
    })
    .slice(0, 2)
    .map((summary) => {
      const ryzmEvent = (summary.ryzmScheduleEntries ?? []).find((event) =>
        event.date === candidate.date && normalizeForMatch(event.venue) === normalizeForMatch(candidate.venue),
      );
      const eventExcerpt = ryzmEvent
        ? "Official schedule entry: date=" + ryzmEvent.date + "; title=" + ryzmEvent.title + "; venue=" + ryzmEvent.venue + "; performers=" + ryzmEvent.performers.join(" / ")
        : summary.text || summary.bodyText || "";
      return {
        sourceName: summary.sourceName,
        title: summary.linkTitle || summary.title || null,
        url: summary.url,
        description: summary.description || null,
        headings: (summary.headings || []).slice(0, 5),
        excerpt: truncateText(eventExcerpt, 3500),
      };
    });

  return [
    "Open-weightの独立イベントQA。候補は1件だけ。出典の記述だけで判定する。",
    "supported: 日本公演の日付・会場・都道府県が一致し、メタル/ハードロック/関連ヘヴィ音楽の根拠がある。都道府県は出典に明記されるか、既知会場の登録所在地と一致すること。",
    "出演者名が出典上の出演者として確認できるか確認する。会場・ホール・ステージ・主催者名をartistsに入れていたらsupportedにせずcodex_reviewとする。候補の都道府県が既知会場の所在地と異なる場合もcodex_reviewとする。出典にない都道府県を推測で支持しない。",
    "出演者の完全性を必ず確認: イベント別出典に 出演 または Confirmed billed performers があれば、その全出演者がcandidate.artistsに各1回だけ含まれること。同じアーティストを日本語名と英語名などの別名で重複させていたり、共演者を1組でも落としていたらsupportedにせずcodex_reviewとする。",
    "reject: 出典が明確にポップ、K-pop、アイドル、レゲエ等を示し、ヘヴィ系根拠がない場合。トークイベント、講演、インタビューなどで実際の音楽ライブ演奏が確認できない場合もrejectする。",
    "codex_review: ジャンルが不明、出典と候補に矛盾、または開催地を出典から確認できない。",
    "knownHeavyArtist=trueは登録済みヘヴィ系アーティスト。会場名やチケット分類だけでジャンルを推定しない。",
    "候補の値を修正しない。JSON objectのみで返す。decisionはsupported/codex_review/rejectのいずれか。",
    '形式: {"decision":"supported|codex_review|reject","reason":"短い日本語"}',
    "candidate_and_evidence:",
    JSON.stringify({
      candidate: {
        id: candidate?.id,
        artists: candidate?.artists,
        tourName: candidate?.tourName,
        date: candidate?.date,
        prefecture: candidate?.prefecture,
        venue: candidate?.venue,
        genres: candidate?.genres,
        isInternational: candidate?.isInternational,
        sourceName: candidate?.sourceName,
        sourceUrl: candidate?.sourceUrl,
      },
      knownHeavyArtist: artistNames.some((artist) =>
        knownArtistNames.has(normalizeForMatch(String(artist))),
      ),
      knownVenuePrefectures: candidate?.venue
        ? [...new Set(publishedEvents
            .filter((event) => normalizeForMatch(event.venue) === normalizeForMatch(candidate.venue))
            .map((event) => event.prefecture))]
        : [],
      evidence: matchingSummaries,
    }),
  ].join("\n");
}

async function reviewRawCandidatesWithOpenWeight(rawCandidates, summaries, knownArtistNames) {
  const records = [];
  let promptTokens = 0;
  const reviewerConfigured = Boolean(candidateReviewModel && candidateReviewModel !== model);

  if (!reviewerConfigured) {
    return {
      model: candidateReviewModel || "未設定",
      promptTokens,
      records: rawCandidates.map((candidate) => ({
        id: candidate?.id || "unknown",
        decision: "codex_review",
        reasons: ["独立レビュー用の別モデルが設定されていません。"],
        suggestedCorrections: {},
      })),
    };
  }

  for (const candidate of rawCandidates) {
    const prompt = buildCandidateReviewPrompt(candidate, summaries, knownArtistNames);
    promptTokens += estimateTokens(prompt);
    let parsed;
    try {
      parsed = await callCandidateLlm(prompt, {
        requestModel: candidateReviewModel,
        stage: "openweight_qa",
        systemPrompt:
          "You are a skeptical independent event-data reviewer. /no_think Return one JSON object only. Use only supplied source evidence. Never invent facts.",
      });
    } catch (error) {
      const reason = "独立レビューの呼び出し失敗: " +
        (error instanceof Error ? error.message : "unknown");
      records.push({
        id: candidate?.id || "unknown",
        decision: "codex_review",
        reasons: [reason],
        suggestedCorrections: {},
      });
      continue;
    }

    const review = parsed?.decision
      ? parsed
      : Array.isArray(parsed?.reviews)
        ? parsed.reviews[0]
        : null;
    const allowed = new Set(["supported", "codex_review", "reject"]);
    if (!review || !allowed.has(review.decision)) {
      const responseKeys = Object.keys(parsed ?? {}).slice(0, 8).join(", ");
      records.push({
        id: candidate?.id || "unknown",
        decision: "codex_review",
        reasons: [
          "独立QAの形式不一致。返却キー: " + (responseKeys || "なし"),
        ],
        suggestedCorrections: {},
      });
      continue;
    }

    records.push({
      id: candidate.id,
      decision: review.decision,
      reasons: Array.isArray(review.reasons)
        ? review.reasons.map(String).slice(0, 3)
        : typeof review.reason === "string"
          ? [review.reason].slice(0, 3)
          : [],
      suggestedCorrections:
        review.suggestedCorrections && typeof review.suggestedCorrections === "object"
          ? review.suggestedCorrections
          : {},
    });
  }
  return { model: candidateReviewModel, promptTokens, records };
}

async function callCandidateLlm(prompt, options = {}) {
  const requestModel = options.requestModel ?? model;
  const systemPrompt = options.systemPrompt ??
    "You extract Japan metal and heavy music live event candidates. /no_think Return JSON only. Never invent facts.";
  const stage = options.stage ?? "llm";

  if (promptOnly && stage === "llm") {
    return { candidates: [], skippedReason: "prompt-only mode; candidate LLM request was skipped." };
  }

  if (!apiKey && !isLoopbackUrl(llmBaseUrl)) {
    return {
      candidates: [],
      skippedReason: "Candidate LLM API key is not configured for a non-local endpoint.",
    };
  }

  const headers = { "Content-Type": "application/json" };
  if (apiKey) headers.Authorization = "Bearer " + apiKey;
  if (!Number.isFinite(llmTimeoutMs) || llmTimeoutMs <= 0) {
    throw new Error("CANDIDATE_LLM_TIMEOUT_MS must be a positive finite number");
  }

  const outputTokenLimit = Math.min(4096, Math.max(3072, 8192 - estimateTokens(prompt) - 512));
  const startedAt = Date.now();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), llmTimeoutMs);
  console.error(
    "[candidate-collection] stage=" + stage + " status=start model=" + requestModel +
      " timeout_ms=" + llmTimeoutMs + " output_tokens=" + outputTokenLimit,
  );
  let response;
  let content = "";

  try {
    response = await sendChatCompletionRequest(llmBaseUrl + "/chat/completions", {
      method: "POST",
      signal: controller.signal,
      headers,
      body: JSON.stringify({
        model: requestModel,
        temperature: 0.1,
        ...(isLoopbackUrl(llmBaseUrl) ? { reasoning_effort: "none" } : {}),
        max_tokens: outputTokenLimit,
        stream: true,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: prompt },
        ],
      }),
    });

    if (!response.ok) throw new Error("HTTP " + response.status);
    content = await readChatCompletionStream(response);
    response.cleanup();
    const parsed = extractJsonObject(content);
    console.error(
      "[candidate-collection] stage=" + stage + " status=complete model=" + requestModel +
        " elapsed_ms=" + (Date.now() - startedAt),
    );
    return parsed;
  } catch (error) {
    response?.cleanup();
    discardResponseBody(response?.body);
    const elapsedMs = Date.now() - startedAt;
    const timedOut = controller.signal.aborted;
    console.error(
      "[candidate-collection] stage=" + stage + " status=failed model=" + requestModel +
        " elapsed_ms=" + elapsedMs + " timeout_ms=" + llmTimeoutMs +
        " reason=" + (timedOut ? "timeout" : error instanceof SyntaxError ? "malformed_json" : "request_error") +
        " output_chars=" + content.length,
    );
    if (timedOut && isLoopbackUrl(llmBaseUrl)) await stopLocalModelAfterTimeout(requestModel);
    const safeErrorDetail = error instanceof SyntaxError
      ? "malformed_json"
      : (error instanceof Error ? error.message : String(error))
        .replace(/https?:\/\/\S+/g, "[url]")
        .replace(/\bBearer[ =:]+[^\s,;]+|\b(?:api[_-]?key|access[_-]?token)[ =:]+[^\s,;]+/gi, "[redacted]")
        .replace(/[\r\n\t]+/g, " ")
        .slice(0, 160);
    const message = timedOut
      ? "Candidate LLM request timed out after " + llmTimeoutMs + "ms (model=" + requestModel + ")"
      : "Candidate LLM request failed (model=" + requestModel + ", error=" +
        (error instanceof Error ? error.name : "unknown") + ", detail=" + safeErrorDetail + ")";
    throw new Error(message, { cause: error });
  } finally {
    clearTimeout(timeout);
  }
}

function buildPrompt(summaries, knownSummary) {
  const priorityArtists = priorityArtistKeywords.join(", ");
  const suppliedPageText = normalizeForMatch(JSON.stringify(summaries));
  const artistNamesVisibleInPages = (artists) => artists.filter((artist) => {
    const normalizedArtistName = normalizeForMatch(artist);
    return normalizedArtistName.length >= 2 && suppliedPageText.includes(normalizedArtistName);
  });
  const relevantKnownDomesticArtists = artistNamesVisibleInPages(knownSummary.knownDomesticArtists.map((entry) => entry.split(" | ", 1)[0]));
  const relevantReviewNeededDomesticArtists = artistNamesVisibleInPages(knownSummary.reviewNeededDomesticArtists);

  return [
    "Metals Calendar is a Japan metal live event calendar.",
    "Act like the project's normal Codex-assisted candidate collection workflow.",
    "Extract only candidate events for manual review from the supplied page summaries.",
    ...(summaries.some((summary) => summary.eventScopedScheduleEntry)
      ? [summaries.some((summary) => summary.ryzmScheduleEntries?.length)
        ? "This input contains exactly one structured official schedule entry. Return that entry only; copy its date, title, venue, and performer list exactly. Do not combine other dates or invent a missing prefecture."
        : "This input contains one event-specific official artist detail page. Extract only its confirmed live performance, use the actual event title and billed performers from the page, and do not assume the source artist is performing when the page names a different act."]
      : []),
    "- Set tourName to the named event or show title when the source provides one; use an artist name only when the event has no separate title.",
    "- Include every confirmed billed performer from the event-specific source in artists; do not omit co-performers just because the page belongs to one monitored artist. When the source gives a Confirmed billed performers list, copy every name from that list.",
    "- Venue, hall, room, stage, and organizer names are not performers. Keep venue lists such as A / B / C in the venue field; never add those place names to artists. If no lineup is given, include only acts the source explicitly identifies as performers.",
    "- List each act only once. Do not list both Japanese and romanized aliases as separate performers; prefer the exact form shown on the event-specific billing line.",
    "Public events must not be updated. These candidates will be shown in /admin/candidates.",
    "",
    "Target information:",
    "- Japan live events, visiting international tours, domestic metal/heavy music shows, festivals.",
    "- Include metal, hard rock, loud rock, metalcore, hardcore, punk/hardcore-adjacent festivals, extreme metal, death metal, black metal, thrash, power metal, and related heavy music.",
    "- Ticket sale starts, lineup additions, date changes, postponements, cancellations are allowed only if the live event itself is clear.",
    "- Album release news alone is out of scope.",
    `- Preferred watch artists include: ${priorityArtists}. Check these carefully, but do not limit candidates to them.`,
    "",
    "Source policy:",
    "- Prefer official band, promoter, venue, label, and ticket pages.",
    "- News or discovery pages may be used only as low/medium confidence candidates and reviewNotes must say official confirmation is needed.",
    "- SNS-only items must be official and low confidence.",
    "- Do not use fan speculation.",
    "- Use the published domestic roster below to recognize acts already represented by scheduled domestic events. Its genre labels are context, not proof about another event; each new show still needs date, venue, and performer evidence in the supplied source.",
    "- The review-needed roster is for artist-name recognition only. A review-needed candidate does not establish that an artist or another show is metal/heavy; require independent heavy-scope evidence in the supplied source.",
    "- Do not infer or invent an artist genre. For any artist without trusted published heavy-scope context, require concrete heavy-music evidence in the page.",
    "- The published roster helps identify domestic artists, but only an artist with a registered metal/heavy genre or an artist in the preferred watch list can support event scope. A review-needed name alone never proves scope.",
    "- A domestic artist's fame, appearance in an old event, or venue/ticket-site metal category alone is not scope evidence. Require a metal/heavy genre or clear event-specific evidence.",
    "- Exclude talk, lecture, interview, radio, and DJ-only listings unless the same source explicitly confirms a live band performance.",
    "- An event's date, venue, and promoter alone do not establish metal/heavy scope. A known heavy co-performer, explicit genre description, or specific heavy-scene event context can establish the connection.",
    "- If the official source explicitly describes the performer as indie/pop/idol or similar, exclude it unless the same event page also gives clear metal/heavy evidence or includes a known target artist.",
    "- If concrete event details exist but no reliable heavy-scope connection can be found, skip the candidate. Do not invent a generic label such as Heavy Music or Heavy Metal to make it fit.",
    "- When scope has some positive evidence but remains uncertain, keep a low-confidence review candidate and start reviewNotes with 対象範囲要確認:; state the positive evidence and the uncertainty.",
    "- When a page contains multiple events, treat each event entry or card as a separate evidence unit. Never combine dates, venues, performers, or ticket links from adjacent entries. Assign a field only when it is supported by the same event entry; if the boundary is unclear, skip the candidate rather than merging context.",
    "- Keep reviewNotes concise (at most 160 characters); state only source-grounded facts and unresolved questions.",
    "- If names or event details are corrupted/garbled in the source text, do not guess them; skip the candidate.",
    "- Only create candidates for events in Japan. A band's overseas activity, including a North American/European tour, is not a Japan event unless the captured source explicitly announces a Japan show or Japan tour.",
    "- Do not create an undated/venue-unknown candidate from a band profile or activity page unless the same source explicitly announces an upcoming Japan performance with details still pending.",
    "- Every non-null event date, venue, and prefecture must be visible in the captured source for that event. If the page does not support a proposed value, skip the candidate rather than guessing it.",
    "- Include actual music performances, not every event involving a metal-related person. Exclude talk events, lectures, interviews, screenings, and similar events unless the source confirms an actual live music performance.",
    "- Exclude events explicitly identified as reggae, ragga, or dancehall unless the billed event also has a clearly confirmed heavy-music performance.",
    "- Exclude generic music news without an event-specific Japan date, venue, and performers, or an event with no evidence connecting it to the site's heavy-live audience.",
    "- If a page describes multiple dates of the same tour, create one candidate per clearly confirmed date when date and venue are visible. Do not return only the lead or first date.",
    "- Split distinct shows, including warm-up/main/aftershow; endDate is only for one continuous event at one venue.",
    "- For a multi-date schedule page, inspect every date/venue row visible in the supplied summary and create one candidate for each clearly confirmed Japan date, even when all dates share one page and tour name.",
    "- Before returning, count the distinct future Japan show dates visible on each official schedule page. Return one candidate for every such date; do not stop after the first date or omit entries because prefecture, ticket URL, or lineup details are missing. Use null for fields not shown and explain the gap in reviewNotes. Only omit a row if it is clearly not a music performance or is outside Japan.",
    "- Include numbered future live entries on official artist schedules with pending details; use listed artist, null unknowns, low confidence.",
    "- When a candidate looks like a tour or multi-date run, do not stop at the first date. Check the artist/promoter/ticket tour page for other Japan dates and add every clearly confirmed date.",
    "- For tour-like candidates, reviewNotes must say whether the full tour schedule was checked. Use wording like `公式ツアーページとチケットページで全日程確認済み` or `他日程の有無は未確認`.",
    "- Treat words like Japan Tour, Tour, nationwide tour, one-man tour, additional show, Tokyo/Nagoya/Osaka dates, and shared ticket reception pages as signals to check for other dates.",
    "- Set isInternational to true when the main purpose is a visiting international artist's Japan show. Domestic-only events should be false.",
    "- If date, prefecture, or venue is missing but the announcement is important, keep the missing field null and explain it in reviewNotes.",
    "- Set prefecture only when it is explicit in the supplied page text or captured venue details. Do not infer it from a venue name; otherwise set it to null.",
    "- When visible, collect event end date, event image URL, organizer/promoter name and URL, ticket price, ticket sale start date, ticket sale end date, and ticket availability.",
    "- Use ticketLinks: null when no ticket purchase URL is visible.",
    "- Do not invent prices. Only set ticketLinks[].price when an actual numeric ticket price is visible. Use null or omit it when unknown.",
    "- Set ticketLinks[].saleStartsAt only when the ticket sale start date is visible. Do not use the event date as the sale start date.",
    "- Every ticketLinks[].url must be a direct ticket purchase/application URL explicitly shown in the captured page summaries. Do not use a venue event page as a ticket URL or repeat it for separate price tiers.",
    "- Set saleStatus to unknown unless the captured page summaries explicitly state the current status for that ticket link. Never infer sold_out or not_started from expired or future dates.",
    "- Use imageUrl only for a relevant event, artist, tour, venue, or official OG image URL from the source page.",
    "- Keep reviewNotes in Japanese and include why a human should review it.",
    "",
    "Return JSON only with this shape:",
    `{
  "candidates": [
    {
      "id": "ascii-slug",
      "artists": ["ARTIST"],
      "tourName": null,
      "date": "YYYY-MM-DD or null",
      "endDate": "YYYY-MM-DD or null",
      "prefecture": "東京都 or null",
      "venue": "venue name or null",
      "genres": ["Heavy Metal"],
      "isInternational": true,
      "ticketUrl": null,
      "ticketLinks": [
        {
          "provider": "eplus|pia|lawson|livepocket|rakuten|creativeman|smash|evp|other",
          "url": "https://...",
          "affiliateUrl": null,
          "price": 8800,
          "saleStartsAt": "YYYY-MM-DD or null",
          "saleStatus": "on_sale|presale|sold_out|not_started|unknown",
          "saleEndsAt": "YYYY-MM-DD or null",
          "priority": 1
        }
      ],
      "imageUrl": "https://... or null",
      "organizerName": "organizer/promoter name or null",
      "organizerUrl": "https://... or null",
      "officialUrl": null,
      "sourceUrl": "https://...",
      "sourceType": "promoter|venue|band_official|ticket|sns|manual",
      "sourceName": "Source name",
      "confidence": "high|medium|low",
      "eventStatus": "scheduled|postponed|cancelled",
      "reviewNotes": "Japanese note for human review"
    }
  ]
}`,
    "",
    "Known published events:",
    knownSummary.published.slice(-knownSummaryLimit).map((line) => `- ${line}`).join("\n"),
    "",
    "Known review-needed candidates:",
    knownSummary.reviewNeeded.slice(-knownSummaryLimit).map((line) => `- ${line}`).join("\n"),
    "",
    "Published domestic artists visible in these source pages:",
    relevantKnownDomesticArtists.map((line) => "- " + line).join("\n"),
    "",
    "Review-needed domestic candidate artists visible in these source pages (recognition only, not scope proof):",
    relevantReviewNeededDomesticArtists.map((line) => "- " + line).join("\n"),
    "",
    `Page summaries (${promptMode}):`,
    JSON.stringify(summaries),
  ].join("\n");
}

function estimateTokens(text) {
  return Math.ceil(text.length / 4);
}

function fitSummaryToPromptBudget(summary, knownSummary, tokenBudget) {
  if (estimateTokens(buildPrompt([summary], knownSummary)) <= tokenBudget) return summary;

  const textKey = typeof summary.text === "string" ? "text" : typeof summary.bodyText === "string" ? "bodyText" : null;
  const originalText = textKey ? summary[textKey] : "";
  let compactSummary = {
    ...summary,
    title: String(summary.title ?? "").slice(0, 300),
    description: String(summary.description ?? "").slice(0, 600),
    linkTitle: String(summary.linkTitle ?? "").slice(0, 400),
    headings: (summary.headings ?? []).slice(0, 8).map((heading) => String(heading).slice(0, 180)),
    scopeEvidence: (summary.scopeEvidence ?? []).slice(0, 4).map((evidence) => String(evidence).slice(0, 400)),
  };

  if (estimateTokens(buildPrompt([compactSummary], knownSummary)) > tokenBudget) {
    compactSummary = {
      ...compactSummary,
      title: String(summary.title ?? "").slice(0, 120),
      description: String(summary.description ?? "").slice(0, 180),
      linkTitle: String(summary.linkTitle ?? "").slice(0, 160),
      headings: (summary.headings ?? []).slice(0, 4).map((heading) => String(heading).slice(0, 120)),
      scopeEvidence: (summary.scopeEvidence ?? []).slice(0, 2).map((evidence) => String(evidence).slice(0, 200)),
    };
  }

  if (textKey) compactSummary[textKey] = "";
  const minimumPromptTokens = estimateTokens(buildPrompt([compactSummary], knownSummary));
  if (minimumPromptTokens > tokenBudget) {
    throw new Error("Fixed prompt metadata exceeds prompt-token-budget after compacting the page summary: " + summary.url + " (" + minimumPromptTokens + " tokens > " + tokenBudget + " budget)");
  }
  if (!textKey) return compactSummary;

  let low = 0;
  let high = originalText.length;
  let best = compactSummary;
  while (low <= high) {
    const middle = Math.floor((low + high) / 2);
    const candidate = { ...compactSummary, [textKey]: originalText.slice(0, middle) };
    if (estimateTokens(buildPrompt([candidate], knownSummary)) <= tokenBudget) {
      best = candidate;
      low = middle + 1;
    } else {
      high = middle - 1;
    }
  }
  return best;
}

function splitPendingNumberedLiveEntries(summary) {
  if (!priorityArtistSources.some((source) =>
    source.type === "band_official" && source.name === summary.sourceName,
  )) return [];

  const pageText = String(summary.text || summary.bodyText || "");
  const matches = [...pageText.matchAll(/第\s*(\d+)\s*回ライブ\s*(20\d{2})年\s*0?(\d{1,2})月\s*0?(\d{1,2})\s*日/g)];
  const seenDates = new Set();
  const entries = [];

  for (const match of matches) {
    const date = match[2] + "-" + match[3].padStart(2, "0") + "-" + match[4].padStart(2, "0");
    if (date < today || seenDates.has(date)) continue;
    seenDates.add(date);

    const nextShowIndex = pageText.indexOf("第", match.index + match[0].length);
    const rowText = pageText.slice(match.index, nextShowIndex < 0 ? match.index + 120 : nextShowIndex).trim();
    if (rowText.length > 100 || /開場|開演|前売|チケット|出演|Livepocket|\b(?:Hall|HALL|ホール|ライブハウス|RizM|CYCLONE)\b/i.test(rowText)) continue;

    const showNumber = match[1];
    const owner = summary.sourceName.replace(/\s+official.*$/i, "").trim();
    const prefecture = rowText.match(/(北海道|東京都|京都府|大阪府|[一-龠]{2,3}県)(?:内)?/)?.[1] ?? null;
    entries.push({
      ...summary,
      title: "第" + showNumber + "回ライブ " + date,
      text: "One upcoming numbered live entry from the official artist schedule. Schedule owner and performer: " + owner + ". Show title: 第" + showNumber + "回ライブ. Confirmed date: " + date + ". Source row: " + rowText + ". Venue, lineup, and ticket details are not listed in this row.",
      bodyText: "",
      primaryArtist: owner,
      numberedLiveDate: date,
      numberedLiveTitle: "第" + showNumber + "回ライブ",
      numberedLiveArtist: owner,
      numberedLivePrefecture: prefecture,
      eventScopedScheduleEntry: true,
    });
  }

  return entries;
}

function buildPromptBatches(summaries, knownSummary, tokenBudget) {
  if (!Number.isFinite(tokenBudget) || tokenBudget <= 0) throw new Error("prompt-token-budget must be a positive finite number");
  const batches = [];
  let currentBatch = [];
  const promptSummaries = summaries.flatMap((summary) => {
    const pendingNumberedEntries = splitPendingNumberedLiveEntries(summary);
    const events = summary.ryzmScheduleEntries ?? [];
    if (!events.length) {
      const isOfficialArtistEventPage = priorityArtistSources.some((source) =>
        source.type === "band_official" && source.name === summary.sourceName,
      ) && /^\/contents\/\d+\/?$/.test(new URL(summary.url).pathname) &&
        /20\d{2}[.\/-]\d{1,2}[.\/-]\d{1,2}/.test(summary.linkTitle ?? "");
      return [
        isOfficialArtistEventPage ? { ...summary, eventScopedScheduleEntry: true } : summary,
        ...pendingNumberedEntries,
      ];
    }
    return [
      ...events.filter((event) => event.date >= today).map((event) => ({
      ...summary,
      title: event.title,
      text: "One official schedule entry only: date=" + event.date + "; title=" + event.title + "; venue=" + event.venue + "; confirmed performers=" + event.performers.join(" / "),
      ryzmScheduleEntries: [event],
      eventScopedScheduleEntry: true,
    })),
      ...pendingNumberedEntries,
    ];
  });
  for (const originalSummary of promptSummaries) {
    const summary = fitSummaryToPromptBudget(originalSummary, knownSummary, tokenBudget);
    const singlePromptTokens = estimateTokens(buildPrompt([summary], knownSummary));
    if (singlePromptTokens > tokenBudget) throw new Error("A page summary exceeds prompt-token-budget even after trimming its body: " + summary.url + " (" + singlePromptTokens + " tokens > " + tokenBudget + " budget)");
    if (summary.eventScopedScheduleEntry) {
      if (currentBatch.length) batches.push(currentBatch);
      currentBatch = [];
      batches.push([summary]);
      continue;
    }
    const nextBatch = [...currentBatch, summary];
    if (currentBatch.length > 0 && estimateTokens(buildPrompt(nextBatch, knownSummary)) > tokenBudget) {
      batches.push(currentBatch);
      currentBatch = [summary];
    } else currentBatch = nextBatch;
  }
  if (currentBatch.length > 0 || batches.length === 0) batches.push(currentBatch);
  return batches;
}

function buildReport({ sections, summaries, candidates, autoAdoptedCount, skipped, skippedReason, prompt, promptBatches, promptBatchTokenCounts, completedLlmBatchCount, failedLlmBatchIndex, candidateReview, diagnostics }) {
  const priorityArtistSourcePageBudget = Math.min(4, Math.ceil(maxTotalPages / 10));
  const trackedSchedulePageBudget = Math.min(8, Math.ceil(maxTotalPages / 4));
  const domesticCandidatePageBudget = Math.min(8, Math.ceil(maxTotalPages / 5));
  const pilotSourceNames = new Set([
    "仙台MACANA（国内広域確認）",
    "広島SECOND CRUTCH（国内広域確認）",
    "松山SALONKITTY（国内広域確認）",
    "鹿児島SR HALL（国内広域確認）",
  ]);
  const sourcePages = (section) => summaries.filter((summary) => summary.sourceName === section.sourceName);
  const priorityArtistReservedPages = summaries.filter((summary) => summary.selectionReason === "priority-artist-source-reserve");
  const trackedReservedPages = summaries.filter((summary) => summary.selectionReason === "scheduled-entity-reserve");
  const domesticCandidateReservedPages = summaries.filter((summary) => summary.selectionReason === "domestic-candidate-artist-reserve");
  const formatTrackedPage = (page) => `${truncateText(page.linkTitle || page.title || "タイトルなし", 100)} — ${page.url}`;
  const candidatesForSource = (section) => {
    const urls = new Set(sourcePages(section).map((summary) => summary.url));
    return candidates.filter((candidate) =>
      candidate.sourceName === section.sourceName || urls.has(normalizeUrl(candidate.sourceUrl, section.entries[0]?.url)),
    );
  };
  const unselectedReason = (section, entry) => {
    const score = scoreResearchEntry(section, entry);
    if (score <= 0) return "スコア対象外";
    const pages = sourcePages(section);
    if (pages.length >= pageLimitForSource(section.sourceName)) return "ソース別ページ上限";
    if (summaries.length >= maxTotalPages) return "全体ページ上限";
    return "重複URLまたは未選定";
  };
  const failedPages = summaries.filter((item) => item.error);
  const reportUrl = (value) => {
    try {
      const url = new URL(value);
      url.search = "";
      url.hash = "";
      return url.toString();
    } catch {
      return String(value).slice(0, 500);
    }
  };
  const lines = [
    "# 候補自動生成レポート (" + today + ")",
    "",
    "候補データと公開イベントデータへの変更を含む提案です。公開サイトへの反映は人間がPRをマージした後です。",
    "",
    "- 対象ソース数: " + sections.length,
    "- 取得リンク数: " + sections.reduce((total, section) => total + section.entries.length, 0),
    "- モデルから受け取った候補数: " + diagnostics.raw,
    "- 必須情報不足で除外した件数: " + diagnostics.invalid,
    "- 既知の重複で除外した件数: " + diagnostics.duplicate,
    "- 既存候補と一致して再検出: " + diagnostics.existingCandidateDuplicate,
    "- 公開済みイベントと一致して再検出: " + diagnostics.publishedDuplicate,
    "- 同一実行内の重複: " + diagnostics.sameRunDuplicate,
    "- 日付・出典・対象範囲などで除外した件数: " + diagnostics.other,
    "- 独立レビューに渡した件数: " + diagnostics.eligible,
    "- 独立レビューで除外した件数: " + diagnostics.qaRejected,
    "- 要約対象ページ数: " + summaries.length,
    "- 要約ページ取得失敗数: " + summaries.filter((item) => item.error).length,
    ...(failedPages.length ? [
      "",
      "## ページ取得失敗",
      "",
      ...failedPages.map((page) => `- ${page.sourceName}: ${reportUrl(page.url)} — ${page.error}`),
    ] : []),
    "- リンク候補ゼロのソース数: " + sections.filter((section) => section.entries.length === 0 && !section.error).length,
    "- リンク収集失敗ソース数: " + sections.filter((section) => section.error).length,
    "- プロンプトモード: " + promptMode,
    "- 候補生成モデル: " + model,
    "- 独立QAモデル: " + candidateReview.model,
    "- QA対象候補数: " + candidateReview.records.length,
    "- QA入力概算: 約" + candidateReview.promptTokens.toLocaleString() + " tokens",
    "- QA結果: supported " + candidateReview.records.filter((item) => item.decision === "supported").length +
      " / Codex確認 " + candidateReview.records.filter((item) => item.decision === "codex_review").length +
      " / reject " + candidateReview.records.filter((item) => item.decision === "reject").length,
    "- モデル入力バッチ数: " + promptBatches.length,
    "- バッチ実行・完了数: " + promptBatchTokenCounts.length + " / " + completedLlmBatchCount,
    "- 失敗バッチ: " + (failedLlmBatchIndex ? failedLlmBatchIndex + " / " + promptBatches.length : "なし"),
    "- バッチごとのページ数: " + promptBatches.map((batch, index) => (index + 1) + "回目 " + batch.length + "ページ").join(" / "),
    "- 1バッチ最大プロンプト概算: " + Math.max(...promptBatchTokenCounts).toLocaleString() + " tokens（予算 " + promptTokenBudget.toLocaleString() + "）",
    "- プロンプト合計概算: " + prompt.length.toLocaleString() + " chars / 約" + estimateTokens(prompt).toLocaleString() + " tokens",
    "- 追加候補数: " + candidates.length,
    "- 自動採用（既知の国内アーティスト・一次ソースで4項目確認）: " + autoAdoptedCount,
    "- 人間確認待ち: " + (candidates.length - autoAdoptedCount),
    "- 登録済み対象: アーティスト " + scheduledArtistNames.length + " / 会場 " + scheduledVenueNames.length + " / チケットサイト " + scheduledTicketDomains.length,
    "- 国内公式アーティスト日程枠: " + priorityArtistSourcePageBudget + "ページ / 選定 " + priorityArtistReservedPages.length + "ページ",
    "- 登録済み対象ページ枠: " + trackedSchedulePageBudget + "ページ / 選定 " + trackedReservedPages.length + "ページ",
    "- 確認待ち国内候補アーティスト枠: " + domesticCandidatePageBudget + "ページ / 選定 " + domesticCandidateReservedPages.length + "ページ",
    "- 来日告知優先枠: 最大 " + Math.min(4, Math.floor(maxTotalPages / 8)) + "ページ / 選定 " + summaries.filter((item) => item.selectionReason === "visiting-announcement-reserve").length + "ページ",
    "- 重複/不正で除外: " + skipped,
    ...(diagnostics.duplicateExamples?.length ? [
      "",
      "## 既知重複の例（最大12件）",
      "",
      ...diagnostics.duplicateExamples.map((candidate) => "- " + candidateAuditLabel(candidate)),
    ] : []),
    "",
    "発見用ソースは候補探索の入口です。公演情報が具体的でも範囲が曖昧な候補は低確信度・要確認として表示します。",
    "",
    "## 来日公演告知の優先選定",
    "",
    ...(() => {
      const announcementPages = summaries.filter((item) => item.selectionReason === "visiting-announcement-reserve");
      return announcementPages.length
        ? announcementPages.map((item) => "- " + (item.linkTitle || item.title || "タイトルなし") + " — " + item.url)
        : ["- 選定なし"];
    })(),
    "",
    "## Open-weight QA reviewer",
    "",
    ...candidateReview.records.map((item) => "- " + item.id + " — " + item.decision + ": " + item.reasons.join(" / ") +
      (Object.keys(item.suggestedCorrections || {}).length ? "（修正案: " + JSON.stringify(item.suggestedCorrections) + "）" : "")),
    ...(candidateReview.records.length ? [""] : ["- QA対象なし", ""]),
    "## ソース別結果",
    "",
    "| ソース | リンク | 要約成功 | 要約失敗 | 未選定 | 候補 | 状態 |",
    "|---|---:|---:|---:|---:|---:|---|",
    ...sections.map((section) => {
      const pages = sourcePages(section);
      const failedPages = pages.filter((item) => item.error).length;
      const selectedUrls = new Set(pages.map((item) => item.url));
      const unselectedCount = section.entries.filter((entry) => !selectedUrls.has(entry.url)).length;
      const candidateCount = candidatesForSource(section).length;
      let status = "取得・判定";
      if (section.error) status = "リンク収集失敗";
      else if (section.entries.length === 0) status = "リンク候補なし";
      else if (pages.length === 0) status = "要約ページ未選定";
      else if (failedPages === pages.length) status = "要約ページ取得失敗";
      else if (candidateCount === 0) status = "取得後、候補なし";
      return "| " + section.sourceName.replaceAll("|", "／") + " | " + section.entries.length + " | " + (pages.length - failedPages) + " | " + failedPages + " | " + unselectedCount + " | " + candidateCount + " | " + status + " |";
    }),
    "",
    "## 登録済みアーティスト・会場・チケットサイトの巡回",
    "",
    "国内監視バンドの公式日程、公開済み公演の対象、開催前の国内確認待ち候補アーティストを別々の優先枠で巡回します。各枠は8時間ごとに開始位置をローテーションし、1ソース1ページずつ選びます。全対象URLを毎回取得する方式ではなく、監視先を順番に巡回します。新しい監視先の開拓はCodexが担当します。",
    "",
    "### 今回、国内監視アーティストの公式日程からモデル入力したページ",
    "",
    ...(priorityArtistReservedPages.length ? priorityArtistReservedPages.map((page) => `- ${page.sourceName}: ${formatTrackedPage(page)}`) : ["- なし"]),
    "",
    "### 今回、登録済み対象の優先枠でモデル入力したページ",
    "",
    ...(trackedReservedPages.length ? trackedReservedPages.map((page) => `- ${page.sourceName}: ${formatTrackedPage(page)}`) : ["- なし"]),
    "",
    "| ソース | 登録済み対象リンク | 優先枠 | 通常枠 | 未選定理由 |",
    "|---|---:|---|---|---|",
    ...sections.filter((section) => section.entries.some((entry) => isTrackedScheduleEntry(section, entry))).map((section) => {
      const pages = sourcePages(section);
      const selectedUrls = new Set(pages.map((page) => page.url));
      const reserved = pages.filter((page) => page.selectionReason === "scheduled-entity-reserve");
      const scored = pages.filter((page) => page.selectionReason === "score");
      const reasons = new Map();
      for (const entry of section.entries) {
        if (!isTrackedScheduleEntry(section, entry) || selectedUrls.has(entry.url)) continue;
        const reason = unselectedReason(section, entry);
        reasons.set(reason, (reasons.get(reason) ?? 0) + 1);
      }
      const formatPages = (items) => items.length
        ? items.map((page) => `${truncateText(page.linkTitle || page.title || "タイトルなし", 100)} — ${page.url}`).join("<br>")
        : "なし";
      const unselected = [...reasons].map(([reason, count]) => `${reason}: ${count}`).join(" / ") || "なし";
      const count = section.entries.filter((entry) => isTrackedScheduleEntry(section, entry)).length;
      return `| ${section.sourceName.replaceAll("|", "／")} | ${count} | ${formatPages(reserved)} | ${formatPages(scored)} | ${unselected} |`;
    }),
    "",
    "### 今回、確認待ち国内候補アーティストの優先枠でモデル入力したページ",
    "",
    ...(domesticCandidateReservedPages.length ? domesticCandidateReservedPages.map((page) => `- ${page.sourceName}: ${formatTrackedPage(page)}`) : ["- なし"]),
    "",
    "## 地方ソースのページ選定",
    "",
    "地方ソースは未来90日以内の月別予定、次に開催予定一覧、次に個別公演ページを各ソース1ページまで先行選定します。残りは通常スコア順です。",
    "",
    "| ソース | 地方優先枠で選定 | 通常スコアで選定 | 未選定理由 |",
    "|---|---|---|---|",
    ...sections.filter((section) => section.sourceName.includes("国内広域確認")).map((section) => {
      const pages = sourcePages(section);
      const selectedUrls = new Set(pages.map((page) => page.url));
      const formatPages = (items) => items.length
        ? items.map((page) => `${truncateText(page.linkTitle || page.title || "タイトルなし", 100)} — ${page.url}`).join("<br>")
        : "なし";
      const regionalPages = pages.filter((page) => ["regional-reserve", "monthly-schedule-reserve"].includes(page.selectionReason));
      const scoredPages = pages.filter((page) => page.selectionReason === "score");
      const reasons = new Map();
      for (const entry of section.entries) {
        if (selectedUrls.has(entry.url)) continue;
        const reason = unselectedReason(section, entry);
        reasons.set(reason, (reasons.get(reason) ?? 0) + 1);
      }
      const unselected = [...reasons].map(([reason, count]) => `${reason}: ${count}`).join(" / ") || "なし";
      return `| ${section.sourceName.replaceAll("|", "／")} | ${formatPages(regionalPages)} | ${formatPages(scoredPages)} | ${unselected} |`;
    }),
    "",
    "## 地方4会場のページ確認",
    "",
    "以下の4会場について、リンク収集、ページ要約の選定、取得結果、モデル入力に含まれた抽出根拠を分けて記録します。",
    "",
  ];

  const pilotSections = sections.filter((item) => pilotSourceNames.has(item.sourceName));
  const presentPilotNames = new Set(pilotSections.map((section) => section.sourceName));
  const missingPilotNames = [...pilotSourceNames].filter((name) => !presentPilotNames.has(name));
  if (missingPilotNames.length > 0) {
    lines.push("対象ソースが調査メモにありません: " + missingPilotNames.join(" / "), "");
  }

  for (const section of pilotSections) {
    const pages = sourcePages(section);
    const sourceCandidates = candidatesForSource(section);
    lines.push("### " + section.sourceName, "");
    lines.push("- リンク収集: " + (section.error ? "失敗: " + section.error : section.entries.length + "件"));
    lines.push("- ページ要約: " + pages.length + "件成功 / " + pages.filter((page) => page.error).length + "件失敗");
    lines.push("- 公演候補: " + sourceCandidates.length + "件");
    if (sourceCandidates.length > 0) {
      lines.push("- 候補ID: " + sourceCandidates.map((candidate) => candidate.id).join(", "));
    }
    lines.push("", "#### ページごとの状態", "");
    for (const entry of section.entries) {
      const page = pages.find((item) => item.url === entry.url);
      const selectionLabel = page?.selectionReason === "regional-reserve"
        ? "地方優先枠"
        : page?.selectionReason === "visiting-announcement-reserve"
          ? "来日告知優先枠"
          : "通常スコア";
      const state = page
        ? page.error ? "取得失敗: " + page.error : "取得成功・モデル入力済み（" + selectionLabel + "）"
        : "未選定: " + unselectedReason(section, entry);
      lines.push("- " + entry.title + " — " + state);
      lines.push("  " + entry.url);
    }
    if (section.entries.length === 0 && section.error) {
      lines.push("- 個別リンクを取得できませんでした。");
    }
    lines.push("", "#### モデル入力に含まれたページ根拠", "");
    if (pages.length === 0) {
      lines.push("- モデルに渡したページはありません。", "");
      continue;
    }
    for (const page of pages) {
      lines.push("- ページ: " + (page.linkTitle || page.title || "タイトルなし"));
      lines.push("  URL: " + page.url);
      if (page.error) {
        lines.push("  取得エラー: " + page.error);
        continue;
      }
      if (page.title) lines.push("  HTML title: " + truncateText(page.title, 180));
      if (page.description) lines.push("  description: " + truncateText(page.description, 240));
      if (page.headings?.length) lines.push("  見出し: " + page.headings.slice(0, 6).map((heading) => truncateText(heading, 80)).join(" / "));
      const extractedText = page.text || page.bodyText || "";
      if (extractedText) {
        const evidenceLimit = page.text ? 1200 : 500;
        lines.push("  抽出本文（モデル入力）: " + truncateText(extractedText, evidenceLimit));
      }
    }
    lines.push("");
  }

  if (skippedReason) {
    lines.push("- 候補生成スキップ理由: " + skippedReason, "");
  }

  lines.push("## Open-weight candidate generator — 候補と確認先", "");
  if (candidates.length === 0) {
    lines.push("- 新規候補なし");
  } else {
    const autoAdopted = candidates.filter((candidate) => candidate.reviewStatus === "published");
    const humanReview = candidates.filter((candidate) => candidate.reviewStatus !== "published");
    if (autoAdopted.length > 0) {
      lines.push("### 自動採用提案（公開サイトへの反映はPRマージ後）", "");
      for (const candidate of autoAdopted) {
        lines.push("- [自動採用提案] " + candidate.id);
        lines.push("  - " + candidate.artists.join(" / "));
        lines.push("  - " + (candidate.date ?? "日付未定") + " / " + ([candidate.prefecture, candidate.venue].filter(Boolean).join(" / ") || "会場未定"));
        lines.push("  - 根拠: " + candidate.sourceName + " — " + candidate.sourceUrl);
      }
      lines.push("");
    }
    if (humanReview.length > 0) {
      lines.push("### 人間確認待ち（/admin/candidates）", "");
    }
    for (const candidate of humanReview) {
      lines.push("- " + candidate.id);
      lines.push("  - " + candidate.artists.join(" / "));
      lines.push("  - " + (candidate.date ?? "日付未定") + " / " + ([candidate.prefecture, candidate.venue].filter(Boolean).join(" / ") || "会場未定"));
      lines.push("  - " + candidate.confidence + " / " + candidate.sourceName);
      lines.push("  - " + candidate.sourceUrl);
      lines.push("  - 確認メモ: " + candidate.reviewNotes);
    }
  }
  return lines.join("\n");
}

async function writeReport(report) {
  if (reportPath) {
    await writeFile(reportPath, report);
  }

  console.log(report);
}

async function appendCandidates(candidates) {
  if (!shouldWrite || candidates.length === 0) {
    return;
  }

  const candidateFilePath = new URL("../src/data/candidate_events.ts", import.meta.url);
  const fileContent = await readFile(candidateFilePath, "utf8");
  const insertIndex = fileContent.lastIndexOf("];");

  if (insertIndex === -1) {
    throw new Error("candidate events array end not found");
  }

  const insertion = candidates
    .map((candidate) => `\n${formatCandidateObject(candidate)}`)
    .join("");
  const precedingContent = fileContent.slice(0, insertIndex).trimEnd();
  const separator = precedingContent.endsWith(",") ? "" : ",";
  const nextContent = `${precedingContent}${separator}${insertion}\n${fileContent.slice(insertIndex)}`;

  await writeFile(candidateFilePath, nextContent);
}

async function main() {
  console.error("[candidate-collection] stage=input status=start");
  const markdown = await readFile(inputPath, "utf8");
  const sections = parseResearchSections(markdown);
  console.error(`[candidate-collection] stage=page_summary status=start sources=${sections.length}`);
  const summaries = await buildPageSummaries(sections);
  const pageFetchFailures = summaries.filter((summary) => summary.error);
  console.error(`[candidate-collection] stage=page_summary status=complete pages=${summaries.length} failures=${pageFetchFailures.length}`);
  const knownIds = buildKnownIdSet();
  const knownCandidateIds = new Set(candidateEvents.map((candidate) => candidate.id));
  const knownPublishedIds = new Set(publishedEvents.map((event) => event.id));
  const knownSummary = getKnownSummary();
  const knownArtistNames = new Set(
    publishedEvents
      .filter((event) =>
        event.status === "scheduled" &&
        !event.isInternational &&
        event.genres.some(isHeavyGenre)
      )
      .flatMap((event) => event.artists)
      .map(normalizeForMatch),
  );
  const knownScopeArtistNames = new Set([
    ...knownArtistNames,
    ...priorityArtistKeywords.map(normalizeForMatch),
    ...discoveryArtistKeywords.map(normalizeForMatch),
  ]);
  const knownArtistGenres = new Map();
  for (const event of publishedEvents) {
    if (event.status !== "scheduled" || event.isInternational) continue;
    for (const artist of event.artists) {
      const key = normalizeForMatch(artist);
      const genres = knownArtistGenres.get(key) ?? new Set();
      for (const genre of event.genres) genres.add(genre);
      knownArtistGenres.set(key, genres);
    }
  }
  for (const [artist, genres] of knownArtistGenres) {
    knownArtistGenres.set(artist, [...genres]);
  }
  const promptBatches = buildPromptBatches(summaries, knownSummary, promptTokenBudget);
  const prompts = [];
  const promptBatchTokenCounts = [];
  const rawCandidates = [];
  const skippedReasons = [];
  let completedLlmBatchCount = 0;
  let failedLlmBatchIndex = null;

  for (let index = 0; index < promptBatches.length; index += 1) {
    const batch = promptBatches[index];
    const batchPrompt = buildPrompt(batch, knownSummary);
    prompts.push(batchPrompt);
    promptBatchTokenCounts.push(estimateTokens(batchPrompt));
    console.error(
      "[candidate-collection] stage=llm_batch status=start index=" +
        (index + 1) + "/" + promptBatches.length +
        " pages=" + batch.length +
        " estimated_tokens=" + estimateTokens(batchPrompt),
    );
    let parsedBatch;
    let stopAfterFailedBatch = true;
    for (let attempt = 1; attempt <= 2; attempt += 1) {
      try {
        parsedBatch = await callCandidateLlm(batchPrompt);
        completedLlmBatchCount += 1;
        break;
      } catch (error) {
        const isMalformedJson = error instanceof Error && error.cause instanceof SyntaxError;
        if (isMalformedJson && attempt === 1) {
          console.error(
            "[candidate-collection] stage=llm_batch status=retry index=" +
              (index + 1) + "/" + promptBatches.length + " reason=malformed_json",
          );
          continue;
        }
        failedLlmBatchIndex ??= index + 1;
        const reason = error instanceof Error ? error.message : String(error);
        skippedReasons.push("LLM batch " + (index + 1) + " failed: " + reason);
        console.error(
          "[candidate-collection] stage=llm_batch status=failed index=" +
            (index + 1) + "/" + promptBatches.length + " reason=" + reason,
        );
        stopAfterFailedBatch = !isMalformedJson;
        break;
      }
    }
    if (!parsedBatch) {
      if (stopAfterFailedBatch) break;
      continue;
    }
    if (Array.isArray(parsedBatch.candidates)) rawCandidates.push(...parsedBatch.candidates);
    if (parsedBatch.skippedReason) {
      skippedReasons.push(parsedBatch.skippedReason);
      break;
    }
  }

  const prompt = prompts.join("\n\n--- candidate batch ---\n\n");
  const candidates = [];
  const autoAdoptedEvents = [];
  const candidateRejectionReasons = [];
  let skipped = skippedReasons.length ? 1 : 0;
  const knownEvents = buildKnownEvents();
  const eligibleCandidates = [];
  const exclusions = {
    invalid: 0,
    duplicate: 0,
    existingCandidateDuplicate: 0,
    publishedDuplicate: 0,
    sameRunDuplicate: 0,
    duplicateExamples: [],
  };

  // Remove malformed, past, known-duplicate, and clearly out-of-scope events
  // before calling the more expensive independent reviewer.
  for (const rawCandidate of rawCandidates) {
    const candidate = normalizeCandidate(rawCandidate, knownIds, knownCandidateIds, knownPublishedIds, knownEvents, summaries, exclusions);

    if (!candidate) {
      skipped += 1;
      continue;
    }
    const candidateInputSourceName = summaries.find((summary) =>
      !summary.error && normalizeUrl(summary.url) === candidate.sourceUrl,
    )?.sourceName ?? null;
    knownIds.add(candidate.id);
    if (candidate.date && candidate.date < today) {
      skipped += 1;
      candidateRejectionReasons.push(candidateAuditLabel(candidate, candidateInputSourceName) + ": 過去の公演日（" + candidate.date + "）");
      continue;
    }

    const rejectedSource = findRejectedCandidateSource(candidate.sourceUrl, rejectedCandidateSources);
    if (rejectedSource) {
      skipped += 1;
      candidateRejectionReasons.push(
        candidateAuditLabel(candidate, candidateInputSourceName) + ": Codexが却下した出典のため除外（" + rejectedSource.reason + "）",
      );
      continue;
    }

    if (!candidate.date && !candidate.venue && !candidate.tourName) {
      skipped += 1;
      candidateRejectionReasons.push(candidateAuditLabel(candidate, candidateInputSourceName) + ": no specific event details (date, venue, or event name)");
      continue;
    }

    const scopeFailureReason = getCandidateScopeFailureReason(
      candidate,
      summaries,
      knownScopeArtistNames,
    );
    const needsCodexJapanReview = scopeFailureReason?.startsWith("Codex確認要:");
    if (scopeFailureReason && !needsCodexJapanReview) {
      skipped += 1;
      candidateRejectionReasons.push(candidateAuditLabel(candidate, candidateInputSourceName) + ": " + scopeFailureReason);
      continue;
    }
    eligibleCandidates.push({ candidate, scopeFailureReason, needsCodexJapanReview });
    knownEvents.push({
      id: candidate.id,
      recordType: "run",
      date: candidate.date,
      endDate: candidate.endDate,
      prefecture: normalizeForMatch(candidate.prefecture),
      venue: normalizeForMatch(candidate.venue),
      artists: candidate.artists.map(normalizeForMatch),
      tourName: normalizeForMatch(candidate.tourName),
    });
  }

  const candidateReview = await reviewRawCandidatesWithOpenWeight(
    eligibleCandidates.map(({ candidate }) => ({
      id: candidate.id,
      artists: candidate.artists,
      tourName: candidate.tourName,
      date: candidate.date,
      prefecture: candidate.prefecture,
      venue: candidate.venue,
      genres: candidate.genres,
      isInternational: candidate.isInternational,
      sourceName: candidate.sourceName,
      sourceUrl: candidate.sourceUrl,
      confidence: candidate.confidence,
    })),
    summaries,
    knownArtistNames,
  );
  const candidateReviewById = new Map(candidateReview.records.map((review) => [review.id, review]));

  for (const { candidate, scopeFailureReason, needsCodexJapanReview } of eligibleCandidates) {
    const modelReview = candidateReviewById.get(candidate.id) ?? {
      decision: "codex_review",
      reasons: ["独立レビュー結果が見つかりません。"],
    };
    if (modelReview.decision === "reject") {
      skipped += 1;
      candidateRejectionReasons.push(
        candidateAuditLabel(candidate, candidate.sourceName) + ": Open-weight QA reject — " + modelReview.reasons.join(" / "),
      );
      continue;
    }

    const needsCodexReview =
      needsCodexJapanReview || modelReview.decision === "codex_review";
    if (needsCodexReview) {
      candidate.confidence = "low";
      const reviewReasons = [
        ...(needsCodexJapanReview
          ? [scopeFailureReason.replace(/^Codex確認要:\s*/, "")]
          : []),
        ...(modelReview.decision === "codex_review" ? modelReview.reasons : []),
      ].filter(Boolean);
      candidate.reviewNotes = "Codex確認要（Open-weight QA）: " +
        [...new Set(reviewReasons)].join(" / ") +
        "。公式ページで確認してください。 Open-weight生成メモ（未検証）: " +
        candidate.reviewNotes;
    } else {
      candidate.reviewNotes = "Open-weight QA（" + candidateReview.model +
        "）で根拠と対象範囲を確認。通常の候補レビューを行ってください。 " + candidate.reviewNotes;
    }

    const autoAdoptionEvidence = needsCodexReview
      ? null
      : getAutoAdoptionEvidence(candidate, summaries, knownArtistNames);
    if (autoAdoptionEvidence) {
      candidate.artists = autoAdoptionEvidence.verifiedArtists;
      candidate.reviewStatus = "published";
      candidate.reviewedAt = today;
      candidate.reviewNotes =
        "自動採用: 公開済みの国内アーティストで、信頼できるソース本文に出演者・日付・会場・都道府県を確認。公開は候補PRの人間マージ後。 " +
        candidate.reviewNotes;
      autoAdoptedEvents.push(toPublishedEvent(candidate, autoAdoptionEvidence, knownArtistGenres));
    }

    knownIds.add(candidate.id);
    knownEvents.push({
      id: candidate.id,
      date: candidate.date,
      endDate: candidate.endDate,
      prefecture: normalizeForMatch(candidate.prefecture),
      venue: normalizeForMatch(candidate.venue),
      artists: candidate.artists.map((artist) => normalizeForMatch(artist)),
      tourName: normalizeForMatch(candidate.tourName),
    });
    candidates.push(candidate);
  }

  const skippedReason = [...new Set([...skippedReasons, ...candidateRejectionReasons])].join("; ") || null;

  await appendCandidates(candidates);
  await appendPublishedEvents(autoAdoptedEvents);
  console.error(`[candidate-collection] stage=write_candidates status=complete count=${candidates.length}`);
  await writeReport(
    buildReport({
      sections,
      summaries,
      candidates,
      autoAdoptedCount: autoAdoptedEvents.length,
      skipped,
      skippedReason,
      prompt,
      promptBatches,
      promptBatchTokenCounts,
      completedLlmBatchCount,
      failedLlmBatchIndex,
      candidateReview,
      diagnostics: {
        raw: rawCandidates.length,
        ...exclusions,
        other: rawCandidates.length - eligibleCandidates.length - exclusions.invalid - exclusions.duplicate,
        eligible: eligibleCandidates.length,
        qaRejected: eligibleCandidates.length - candidates.length,
      },
    }),
  );
  if (failedLlmBatchIndex && completedLlmBatchCount === 0) {
    process.exitCode = 1;
  }
}

await main();
