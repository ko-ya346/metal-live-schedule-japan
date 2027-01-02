import { candidateEvents } from "../src/data/candidate_events.ts";
import { crawlTargets } from "../src/data/crawlTargets.ts";
import { events } from "../src/data/events.ts";
import { canFetchUrl } from "./lib/robots-policy.mjs";
import {
  scheduledArtistNames,
  scheduledEntityKeywords,
  scheduledTicketDomains,
  scheduledVenueNames,
  reviewCandidateArtistNames,
} from "./lib/registered-schedule-targets.mjs";
import {
  discoveryArtistKeywords,
  manualSnsSources,
  priorityArtistSources,
  promoterTicketSources,
} from "../src/data/watchTargets.ts";

const today = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Asia/Tokyo",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
}).format(new Date());

const curatedSources = [
  {
    name: "Creativeman",
    url: "https://www.creativeman.co.jp/news/",
    region: "nationwide",
    maxLinks: 6,
  },
  {
    name: "Creativeman artists",
    url: "https://www.creativeman.co.jp/artist/",
    region: "nationwide",
    maxLinks: 8,
  },
  {
    name: "UDO",
    url: "https://www.udo.jp/concert",
    region: "nationwide",
    maxLinks: 5,
  },
  {
    name: "SMASH",
    url: "https://smash-jpn.com/",
    region: "nationwide",
    maxLinks: 5,
  },
  {
    name: "Evoken / EVP",
    url: "https://evp.jp/",
    region: "nationwide",
    maxLinks: 5,
  },
  {
    name: "eplus metal / hardcore",
    url: "https://eplus.jp/sf/live/metal-core",
    region: "nationwide",
    maxLinks: 8,
    broadDiscovery: true,
  },
  {
    name: "eplus metal / hardcore page 2",
    url: "https://eplus.jp/sf/live/metal-core/p2",
    region: "nationwide",
    maxLinks: 8,
    broadDiscovery: true,
  },
  {
    name: "eplus metal / hardcore page 3",
    url: "https://eplus.jp/sf/live/metal-core/p3",
    region: "nationwide",
    maxLinks: 8,
    broadDiscovery: true,
  },
  {
    name: "amass live news",
    url: "https://amass.jp/",
    region: "nationwide",
    maxLinks: 6,
  },
  {
    name: "Club Citta NEWS",
    url: "https://clubcitta.co.jp/information",
    region: "kanto",
    maxLinks: 24,
  },
  {
    name: "SHINJUKU ANTIKNOCK",
    url: "https://www.antiknock.net/",
    region: "kanto",
    maxLinks: 4,
  },
  {
    name: "Zirco Tokyo",
    url: "https://zirco-tokyo.jp/",
    region: "kanto",
    maxLinks: 4,
  },
  {
    name: "大塚Deepa",
    url: "https://otsukadeepa.jp/",
    region: "kanto",
    maxLinks: 4,
  },
];

const rockateriaTarget = crawlTargets.find((target) => target.id === "rockateria-sendai");
const rockateriaMonthlySources = rockateriaTarget?.enabled
  ? Array.from({ length: 4 }, (_, offset) => {
      const [year, month] = today.split("-").map(Number);
      const scheduleMonth = new Date(Date.UTC(year, month - 1 + offset, 1));
      const scheduleYear = scheduleMonth.getUTCFullYear();
      const scheduleMonthNumber = String(scheduleMonth.getUTCMonth() + 1).padStart(2, "0");
      const url = new URL(rockateriaTarget.url);
      url.searchParams.set("y", String(scheduleYear));
      url.searchParams.set("month", scheduleMonthNumber);
      return {
        name: `ROCKATERIA ${scheduleYear}.${scheduleMonthNumber}`,
        url: url.toString(),
        region: rockateriaTarget.region,
        maxLinks: 6,
        broadDiscovery: true,
      };
    })
  : [];

const curatedSourceUrls = new Set(curatedSources.map((source) => source.url));
const configuredWatchSourceUrls = new Set([
  ...promoterTicketSources.map((source) => source.url),
  ...priorityArtistSources.map((source) => source.url),
]);
const sources = [
  ...curatedSources,
  ...promoterTicketSources.map((source) => ({
    name: source.name,
    url: source.url,
    region: source.region,
    maxLinks: source.priority === "high" ? 8 : 5,
    broadDiscovery: source.broadDiscovery,
  })),
  ...priorityArtistSources.map((source) => ({
    name: source.name,
    url: source.url,
    type: source.type,
    region: source.region,
    maxLinks: source.priority === "high" ? 8 : 5,
  })),
  ...crawlTargets
    .filter(
      (target) =>
        target.enabled &&
        !curatedSourceUrls.has(target.url) &&
        !configuredWatchSourceUrls.has(target.url),
    )
    .map((target) => ({
      name: target.name,
      url: target.url,
      region: target.region,
      maxLinks:
        target.region === "kansai"
          ? target.priority === "high"
            ? 10
            : 6
          : target.priority === "high"
            ? 6
            : 4,
      broadDiscovery: target.broadDiscovery,
    })),
  ...rockateriaMonthlySources,
];

const regionLabels = {
  kanto: "関東首都圏",
  kansai: "大阪近辺",
  tokai: "名古屋・東海",
  other: "その他地域",
  nationwide: "全国・来日",
};

const regionOrder = ["nationwide", "kanto", "kansai", "tokai", "other"];
const fetchTimeoutMs = Number(process.env.RESEARCH_FETCH_TIMEOUT_MS ?? "25000");
const fetchRetryCount = Number(process.env.RESEARCH_FETCH_RETRIES ?? "3");
const retryBaseDelayMs = Number(process.env.RESEARCH_FETCH_RETRY_DELAY_MS ?? "1500");

const includeKeywords = [
  "metal",
  "heavy",
  "hardcore",
  "metalcore",
  "loud",
  "death",
  "thrash",
  "punk",
  "新規公演",
  "来日",
  "メタル",
  "ラウド",
  "ハードコア",
  ...discoveryArtistKeywords,
  "FRONTLINE FESTIVAL",
  "MORBIDFEST",
  "Black Sun Rising",
  "Pagan Metal",
  "PUNK LIVES",
  ...scheduledEntityKeywords,
  ...reviewCandidateArtistNames,
];

const excludePatterns = [
  /facebook\.com/i,
  /line\.me/i,
  /twitter\.com/i,
  /x\.com/i,
  /instagram\.com/i,
  /youtube\.com/i,
  /tiktok\.com/i,
  /mailto:/i,
  /tel:/i,
  /\/contact/i,
  /\/inquiry/i,
  /\/privacy/i,
  /\/goods/i,
  /\/faq/i,
  /\/company/i,
  /\/access/i,
  /\/equipment/i,
  /\/blog/i,
  /\/news/i,
  /\/login/i,
  /\/mypage/i,
  /\/register/i,
  /\/search/i,
  /ticket-account\.pia\.jp/i,
  /\/sf\/word\//i,
  /\/newrelease/i,
  /\/tag\//i,
  /hb\.afl\.rakuten\.co\.jp/i,
  /backnumber/i,
  /\/schedule\/cancel\/?$/i,
  /^会員メニュー$/,
  /^メタル･ハードコアのワード一覧$/,
  /^ジャンルで探す$/,
  /^次へ$/,
  /^前へ$/,
  /^コンテンツへスキップ$/,
  /^New Release$/i,
  /^100%Metal - metal100\.com$/i,
  /^Top$/i,
  /^Tour Date$/i,
  /^WOM$/i,
  /^About$/i,
  /^Home$/i,
  /^News$/i,
  /^Schedule$/i,
  /^Equipment$/i,
  /^BLOG$/i,
  /^Prev\.Month$/i,
  /^Next\.Month$/i,
  /^&nbsp;$/i,
  /^一覧$/i,
  /^[一-龥ぁ-んァ-ン]+府$/,
  /^[一-龥ぁ-んァ-ン]+県$/,
  /周辺$/,
  /^[0-9]+$/,
];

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

function decodeHtml(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function stripTags(value) {
  return decodeHtml(value.replace(/<[^>]*>/g, " "));
}

function normalizeUrl(href, baseUrl) {
  try {
    const url = new URL(decodeHtml(href), baseUrl);
    url.hash = "";
    return url.toString();
  } catch {
    return null;
  }
}

function extractLinks(html, baseUrl) {
  const links = [];
  const anchorPattern = /<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  let match;

  while ((match = anchorPattern.exec(html)) !== null) {
    const url = normalizeUrl(match[1], baseUrl);
    const title = stripTags(match[2]);

    if (!url || title.length === 0) {
      continue;
    }

    links.push({ title, url });
  }

  return links;
}

function getMatchedKeywords(title, url) {
  const haystack = `${title} ${url}`.toLowerCase();

  return includeKeywords.filter((keyword) =>
    haystack.includes(keyword.toLowerCase()),
  );
}

function isExcluded(title, url) {
  if (/[{}]/.test(url)) return true;
  if (/\/(?:categories?|cart|law)(?:\/|$)/i.test(url) || /\/items\/all(?:\/|$)/i.test(url)) return true;
  const value = `${title} ${url}`;
  return excludePatterns.some((pattern) => pattern.test(title) || pattern.test(value));
}

function getKnownUrls() {
  const urls = new Set();

  for (const event of events) {
    if (event.ticketUrl) {
      urls.add(event.ticketUrl);
    }

    if (event.officialUrl) {
      urls.add(event.officialUrl);
    }
  }

  for (const candidate of candidateEvents) {
    urls.add(candidate.sourceUrl);

    if (candidate.ticketUrl) {
      urls.add(candidate.ticketUrl);
    }

    if (candidate.officialUrl) {
      urls.add(candidate.officialUrl);
    }
  }

  return urls;
}

async function fetchHtml(url) {
  if (!(await canFetchUrl(url))) {
    throw new Error("robots.txt disallows this URL or its policy could not be fetched");
  }

  let lastError;

  for (let attempt = 1; attempt <= fetchRetryCount; attempt += 1) {
    try {
      const response = await fetch(url, {
        signal: AbortSignal.timeout(fetchTimeoutMs),
        headers: {
          "User-Agent": "MetalsCalendarResearchBot/0.1 (+https://metalscalendar.com)",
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
    }
  }

  const message = lastError instanceof Error ? lastError.message : "Unknown error";
  throw new Error(`${message} after ${fetchRetryCount} attempts`);
}

function isOfficialArtistScheduleEntry(source, link) {
  if (source.type !== "band_official") return false;
  try {
    const sourceUrl = new URL(source.url);
    const linkUrl = new URL(link.url);
    return sourceUrl.hostname === linkUrl.hostname &&
      /^\/contents\/\d+\/?$/.test(linkUrl.pathname) &&
      /20\d{2}[.\/-]\d{1,2}[.\/-]\d{1,2}/.test(link.title) &&
      /(?:LIVE|ONEMAN|EVENT|FEST|ライブ|公演|ツアー|バースデー)/i.test(link.title);
  } catch {
    return false;
  }
}

function isRyzmOfficialScheduleRoot(source, url) {
  if (source.type !== "band_official") return false;
  try {
    const sourceUrl = new URL(source.url);
    const linkUrl = new URL(url);
    return (sourceUrl.hostname === "ryzm.jp" || sourceUrl.hostname.endsWith(".ryzm.jp")) &&
      sourceUrl.pathname.replace(/\/$/, "") === "/live" &&
      linkUrl.href.replace(/\/$/, "") === sourceUrl.href.replace(/\/$/, "");
  } catch {
    return false;
  }
}

function isRockateriaMonthlySchedule(source) {
  try {
    const url = new URL(source.url);
    return url.hostname === "rockateria.net" &&
      url.pathname === "/schedule/" &&
      url.searchParams.has("y") &&
      url.searchParams.has("month");
  } catch {
    return false;
  }
}

function isOfficialArtistScheduleRoot(source) {
  if (source.type !== "band_official") return false;

  try {
    const path = new URL(source.url).pathname;
    return /(?:^|\/)(?:live|schedule|tourdates?|shows?|upcoming)(?:\/|$)/i.test(path);
  } catch {
    return false;
  }
}

function isGipScheduleRoot(source) {
  try {
    const url = new URL(source.url);
    return url.hostname === "www.gip-web.co.jp" && url.pathname.replace(/\/+$/, "") === "/schedule";
  } catch {
    return false;
  }
}

function isGipScheduleDetail(source, candidate) {
  if (!isGipScheduleRoot(source)) return false;

  try {
    const url = new URL(candidate.url);
    return url.hostname === "www.gip-web.co.jp" && /^\/schedule\/detail\/\d+\/?$/.test(url.pathname);
  } catch {
    return false;
  }
}

function extractGipScheduleEventLinks(html, baseUrl) {
  const blocks = html.match(/<div\s+class=["'][^"']*\bpost\b[^"']*["'][^>]*>[\s\S]*?<!--\s*\/\.post\s*-->/gi) ?? [];
  const eventLinks = [];

  for (const block of blocks) {
    const eventContext = stripTags(block.replace(/<!--[\s\S]*?-->/g, "")).replace(/\s+/g, " ").trim();
    for (const link of extractLinks(block, baseUrl)) {
      if (!/\/schedule\/detail\/\d+\/?$/i.test(new URL(link.url).pathname)) continue;
      eventLinks.push({ ...link, title: eventContext.slice(0, 400) || link.title });
    }
  }

  return eventLinks;
}

async function collectSource(source, knownUrls, globalSeenUrls) {
  try {
    const html = await fetchHtml(source.url);
    const isGipRoot = isGipScheduleRoot(source);
    const genericLinks = extractLinks(html, source.url);
    const links = isGipRoot
      ? [
          ...extractGipScheduleEventLinks(html, source.url),
          ...genericLinks.filter((link) => !isGipScheduleDetail(source, link)),
        ]
      : genericLinks;
    const candidates = [];

    for (const link of links) {
      const recurringScheduleRoot = isRyzmOfficialScheduleRoot(source, link.url);
      if (
        (!recurringScheduleRoot && globalSeenUrls.has(link.url)) ||
        (!recurringScheduleRoot && knownUrls.has(link.url)) ||
        isExcluded(link.title, link.url)
      ) {
        continue;
      }

      if (recurringScheduleRoot && candidates.some((candidate) => candidate.url === link.url)) {
        continue;
      }

      const isEplusMetalListing = /^https:\/\/eplus\.jp\/sf\/live\/metal-core(?:\/p\d+)?\/?$/i.test(source.url);
      if (
        isEplusMetalListing &&
        !/^https:\/\/eplus\.jp\/sf\/detail\//i.test(link.url)
      ) {
        continue;
      }

      const matchedKeywords = getMatchedKeywords(link.title, link.url);
      const officialScheduleEntry = isOfficialArtistScheduleEntry(source, link);
      if (matchedKeywords.length === 0 && !source.broadDiscovery && !officialScheduleEntry) {
        continue;
      }

      candidates.push({
        ...link,
        title: recurringScheduleRoot ? `${source.name} schedule` : link.title,
        matchedKeywords: recurringScheduleRoot && matchedKeywords.length === 0
          ? ["公式日程"]
          : officialScheduleEntry && matchedKeywords.length === 0
            ? ["公式日程"]
            : matchedKeywords,
        officialScheduleEntry: officialScheduleEntry || recurringScheduleRoot,
      });
    }

    if (
      isRockateriaMonthlySchedule(source) &&
      !candidates.some((candidate) => candidate.url === source.url)
    ) {
      candidates.unshift({
        title: `${source.name} official monthly schedule`,
        url: source.url,
        matchedKeywords: ["official schedule"],
        officialScheduleEntry: true,
      });
    }

    if (
      isOfficialArtistScheduleRoot(source) &&
      !candidates.some((candidate) => candidate.url === source.url)
    ) {
      candidates.unshift({
        title: `${source.name} official schedule`,
        url: source.url,
        matchedKeywords: ["公式日程"],
        officialScheduleEntry: true,
      });
    }

    if (
      isRyzmOfficialScheduleRoot(source, source.url) &&
      !candidates.some((candidate) => candidate.url === source.url)
    ) {
      candidates.push({
        title: `${source.name} schedule`,
        url: source.url,
        matchedKeywords: ["公式日程"],
        officialScheduleEntry: true,
      });
    }

    const sourceCandidates = isGipScheduleRoot(source)
      ? [...new Map(candidates.map((candidate) => [candidate.url, candidate])).values()]
      : candidates;
    sourceCandidates.sort((a, b) => {
      const detailPriority = Number(isGipScheduleDetail(source, b)) - Number(isGipScheduleDetail(source, a));
      const keywordPriority = isGipScheduleRoot(source)
        ? b.matchedKeywords.length - a.matchedKeywords.length
        : 0;
      return detailPriority || keywordPriority || Number(b.officialScheduleEntry) - Number(a.officialScheduleEntry);
    });
    const results = sourceCandidates.slice(0, source.maxLinks).map(({ officialScheduleEntry, ...link }) => {
      globalSeenUrls.add(link.url);
      return link;
    });

    if (source.url === "https://hanabie.jp/live/" && !results.some((link) => link.url === source.url)) {
      globalSeenUrls.add(source.url);
      results.unshift({
        title: "HANABIE. official live schedule",
        url: source.url,
        matchedKeywords: getMatchedKeywords("HANABIE", source.url),
      });
      if (results.length > source.maxLinks) results.pop();
    }

    return {
      source,
      links: results,
      error: null,
    };
  } catch (error) {
    return {
      source,
      links: [],
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

function renderMarkdown(results) {
  const lines = [
    `# 新着ライブ調査メモ (${today})`,
    "",
    "このIssueのリンクは自動収集された調査材料です。候補イベントとして正しいとは限りません。",
    `登録済みの今後の公演から ${scheduledArtistNames.length} 組のアーティスト、${scheduledVenueNames.length} 会場、${scheduledTicketDomains.length} チケットサイトの名称・ドメインを監視語に使い、国内の確認待ち候補に含まれる ${reviewCandidateArtistNames.length} 組のアーティスト名も探索語に加えています。対象は既存の公式/会場/プロモーター/チケット情報源で確認し、新しい監視先の追加・開拓はCodexが行います。`,
    "",
    "## Codexへの依頼",
    "",
    "```text",
    "このIssueの自動収集リンクを参考にしつつ、追加で公式/信頼できるソースを確認して、新着ライブ候補を src/data/candidate_events.ts に review_needed で追加してください。",
    "ツアー名、Japan Tour、複数都市、同一チケット受付が見えた場合は、単発で追加せず公式/プロモーター/チケットページで他日程も確認してください。",
    "ツアー系候補の reviewNotes には、全日程確認済みか、他日程の有無が未確認かを書いてください。",
    "公開イベントには追加しないでください。",
    "重複を避け、npm run data:validate と npm run build を通してください。",
    "```",
    "",
    "## 自動収集リンク",
    "",
  ];

  for (const region of regionOrder) {
    const regionResults = results.filter(
      (result) => (result.source.region ?? "nationwide") === region,
    );

    if (regionResults.length === 0) {
      continue;
    }

    const linkCount = regionResults.reduce(
      (count, result) => count + result.links.length,
      0,
    );

    lines.push(`### ${regionLabels[region]}`);
    lines.push("");
    lines.push(`候補リンク数: ${linkCount}`);
    lines.push("");

    for (const result of regionResults) {
      const sourceName = result.source.broadDiscovery
        ? `${result.source.name}（国内広域確認）`
        : result.source.name;
      lines.push(`#### ${sourceName}`);
      lines.push("");

      if (result.error) {
        lines.push(`- 取得失敗: ${result.error}`);
        lines.push("");
        continue;
      }

      if (result.links.length === 0) {
        lines.push("- 新しい調査リンク候補なし");
        lines.push("");
        continue;
      }

      for (const link of result.links) {
        lines.push(`- ${link.title}`);
        lines.push(`  ${link.url}`);
        lines.push(
          `  ${link.matchedKeywords.length > 0
            ? `keywords: ${link.matchedKeywords.join(", ")}`
            : "国内地域公式スケジュールから収集。ジャンルは候補生成モデルが判定。"}`,
        );
      }

      lines.push("");
    }
  }

  lines.push("## 毎回手動確認するSNS/検索");
  lines.push("");
  lines.push("XはログインやJavaScript依存でHTML取得が安定しないため、自動取得結果とは別に毎回確認します。");
  lines.push("");

  for (const source of manualSnsSources) {
    lines.push(`- ${source.name}`);
    lines.push(`  ${source.url}`);
    lines.push(`  notes: ${source.notes}`);
  }

  lines.push("");
  lines.push("## 作業後チェック");
  lines.push("");
  lines.push("- [ ] /admin/candidates で候補を確認");
  lines.push("- [ ] 公開するものだけ公開");
  lines.push("- [ ] 対象外は ignore");
  lines.push("- [ ] 必要ならX投稿");
  lines.push("- [ ] push");

  return lines.join("\n");
}

async function main() {
  const knownUrls = getKnownUrls();
  const globalSeenUrls = new Set(knownUrls);
  const results = [];

  for (const source of sources) {
    results.push(await collectSource(source, knownUrls, globalSeenUrls));
    await delay(1200);
  }

  console.log(renderMarkdown(results));
}

await main();
