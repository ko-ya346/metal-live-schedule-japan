import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { chmod, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { hasArtistNameEvidence, hasOfficialBandMetalEvidence } from "./lib/candidate-scope-evidence.mjs";
import { findRejectedCandidateSource } from "./lib/rejected-candidate-sources.mjs";
import { selectVisitingAnnouncementEntries } from "./lib/visiting-announcement-selection.mjs";
import { hasEventSpecificUrlDateEvidence } from "./lib/event-date-evidence.mjs";

const exec = promisify(execFile);
assert.equal(hasArtistNameEvidence("CRYZ Xmas’26", "CRY"), false, "a short artist name cannot match a longer Latin name");
assert.equal(hasArtistNameEvidence("CRY Xmas’26", "CRY"), true, "short artist names match when separated");
assert.equal(hasArtistNameEvidence("U.D.O. live schedule", "UDO"), true, "short names allow punctuation separators");
assert.equal(hasArtistNameEvidence("crystal lake", "cry"), false, "short names do not match inside unrelated words");
assert.equal(
  hasEventSpecificUrlDateEvidence(
    "https://example.test/schedule/20270109/",
    "2027-01-09",
    "NIGHT 01/ 09 SAT UNDYING WORDS 新宿ANTIKNOCK",
  ),
  true,
  "an exact event-date path plus matching split month/day text grounds the date",
);
assert.equal(
  hasEventSpecificUrlDateEvidence(
    "https://example.test/schedule/20270109/",
    "2027-01-10",
    "NIGHT 01/ 09 SAT UNDYING WORDS 新宿ANTIKNOCK",
  ),
  false,
  "a URL date cannot support a different candidate date",
);
assert.equal(
  hasEventSpecificUrlDateEvidence(
    "https://example.test/schedule/2027/01/",
    "2027-01-09",
    "NIGHT 01/ 09 SAT UNDYING WORDS 新宿ANTIKNOCK",
  ),
  false,
  "a generic monthly page URL cannot supply a missing event date",
);
assert.equal(
  hasEventSpecificUrlDateEvidence(
    "https://example.test/schedule/event?date=20270109",
    "2027-01-09",
    "NIGHT 01/ 09 SAT UNDYING WORDS 新宿ANTIKNOCK",
  ),
  false,
  "a date in a query string is not accepted as event-specific URL evidence",
);
assert.equal(
  hasEventSpecificUrlDateEvidence(
    "https://example.test/schedule/20270109/",
    "2027-01-09",
    "NIGHT 02/ 11 SAT UNDYING WORDS 大阪",
  ),
  false,
  "the event page body must also show the candidate month and day",
);

const announcementItems = [
  { section: { sourceName: "Club Citta NEWS" }, entry: { title: "2026.11.28 公演情報 4/14,15 TX2 初来日公演決定！", url: "https://clubcitta.co.jp/information/450" }, score: 30, sectionIndex: 0, entryIndex: 1 },
  { section: { sourceName: "CHROSH ticket shop" }, entry: { title: "SATAN来日公演2日通し券", url: "https://chrosh.theshop.jp/items/133737080" }, score: 80, sectionIndex: 1, entryIndex: 0 },
  { section: { sourceName: "Club Citta NEWS" }, entry: { title: "2026.12.06 公演情報 4/8,9 HAREM SCAREM 来日公演決定！", url: "https://clubcitta.co.jp/information/447" }, score: 27, sectionIndex: 0, entryIndex: 2 },
  { section: { sourceName: "Other source" }, entry: { title: "Generic live schedule 2027", url: "https://example.test/schedule" }, score: 99, sectionIndex: 2, entryIndex: 0 },
];
assert.deepEqual(
  selectVisitingAnnouncementEntries(announcementItems, {
    budget: 2,
    seenUrls: new Set(),
    sourceCounts: new Map(),
    pageLimitForSource: () => 3,
  }).map((item) => item.entry.url),
  ["https://clubcitta.co.jp/information/447", "https://clubcitta.co.jp/information/450"],
  "recent official Japan announcements outrank older tour links and ticket products",
);
assert.equal(
  selectVisitingAnnouncementEntries(announcementItems, {
    budget: 4,
    seenUrls: new Set(["https://clubcitta.co.jp/information/447"]),
    sourceCounts: new Map([["Club Citta NEWS", 3]]),
    pageLimitForSource: () => 3,
  }).length,
  0,
  "already selected URLs and sources at their page limit are skipped",
);
const run = (file, args, options = {}) => {
  const environment = options.env || process.env;
  return exec(file, args, {
    ...options,
    env: {
      ...environment,
      CANDIDATE_REVIEW_LLM_MODEL: "fixture-reviewer",
    },
  });
};
const rejectedSourceFixture = {
  sourceUrl: "https://example.test/event/metal-show",
  reason: "Codex reviewed this exact source and rejected it.",
};
assert.equal(
  findRejectedCandidateSource("https://example.test/event/metal-show#tickets", [rejectedSourceFixture]),
  rejectedSourceFixture,
  "an exact rejected source URL is skipped even when only the fragment differs",
);
assert.equal(
  findRejectedCandidateSource("https://example.test/event/another-show", [rejectedSourceFixture]),
  null,
  "rejecting one source does not exclude another event by the same artist",
);
const batchPromptTokenBudget = 3400;
const temp = await mkdtemp(path.join(tmpdir(), "research-candidates-check-"));
let receivedRequest = null;
let receivedRequestCount = 0;
const requestHistory = [];
let partialTimeoutRequestCount = 0;
let malformedJsonRequestCount = 0;
let timedOutConnectionClosed = false;
let candidatesBeforeTimeout = null;
let eventsBeforeTests = null;

const server = createServer(async (request, response) => {
  if (request.url === "/split-date-event") {
    response.setHeader("Content-Type", "text/html; charset=utf-8");
    response.end("<title>KNOSIS EXDEUS RELEASE SHOW</title><h1>KNOSIS</h1><p>2 23 2099 Tuesday 神奈川県 CLUB CITTA Kawasaki Metalcore</p>");
    return;
  }

  if (request.url === "/oversized-summary-event") {
    response.setHeader("Content-Type", "text/html; charset=utf-8");
    response.end('<title>TEST METAL JAPAN TOUR 2099</title><meta name="description" content="' + "Heavy metal live event. ".repeat(6000) + '"><p>2099-01-02 東京都 TEST HALL</p>');
    return;
  }

  if (request.url.startsWith("/official-event")) {
    response.setHeader("Content-Type", "text/html; charset=utf-8");
    response.end("<title>MIZU NO YUME / TEST METAL JAPAN TOUR 2099</title><p>2099-01-02 東京都 東京 TEST HALL</p>");
    return;
  }

  if (request.url === "/baseball-event") {
    response.setHeader("Content-Type", "text/html; charset=utf-8");
    response.end("<title>WINTER EVENT 2099</title><h1>真中満 WINTER EVENT</h1><p>2099-01-02 東京都 TEST HALL 出演者：真中満。</p><p>" + "イベント概要の補足説明です。 ".repeat(30) + "東京ヤクルトスワローズ元監督、プロ野球解説者。ゲスト：球団マスコット。</p>");
    return;
  }

  if (request.url === "/undated-kit-event") {
    response.setHeader("Content-Type", "text/html; charset=utf-8");
    response.end("<title>KEEP IT TRUE JAPAN 2027</title><h1>KEEP IT TRUE JAPAN 2027</h1><p>Heavy Metal festival in Japan. More details to follow.</p>");
    return;
  }

  if (request.url === "/known-band-event") {
    response.setHeader("Content-Type", "text/html; charset=utf-8");
    response.end("<title>SEX MACHINEGUNS 愛知公演</title><h1>SEX MACHINEGUNS</h1><p>2099-01-02 愛知県 TEST HALL / Zepp Nagoya</p>");
    return;
  }

  if (request.url === "/member-alias-duplicate-event") {
    response.setHeader("Content-Type", "text/html; charset=utf-8");
    response.end("<title>人間椅子倶楽部</title><h1>12/20 EVENT 鈴木研一 個人活動情報</h1><p>2026-12-20 神奈川県 CLUB CITTA’ 出演：伊藤政則。GUEST DJ：鈴木研一（人間椅子）。</p>");
    return;
  }

  if (request.url === "/historical-metal-event") {
    response.setHeader("Content-Type", "text/html; charset=utf-8");
    response.end("<title>TEST ACT live</title><h1>TEST ACT</h1><p>2099-01-02 東京都 TEST HALL 出演：TEST ACT。</p><p>" + "今回の公演情報です。 ".repeat(80) + "過去の公演履歴：TEST ACT appeared alongside a metal band at an old event.</p>");
    return;
  }

  if (request.url === "/non-heavy-event") {
    response.setHeader("Content-Type", "text/html; charset=utf-8");
    response.end("<title>wave to earth - the pieces tour</title><p>Korean indie band wave to earth 2099-01-02 東京都 TEST HALL</p>");
    return;
  }

  if (request.url === "/corrupt-event") {
    response.setHeader("Content-Type", "text/html; charset=utf-8");
    response.end("<title>�{�{�_�� live</title><p>�{�{�_�� 2027-01-05 �N���R����z�[��</p>");
    return;
  }

  if (request.url === "/numbered-pending-event") {
    response.setHeader("Content-Type", "text/html; charset=utf-8");
    response.end("<title>SAISEIGA Official Live</title><h1>SAISEIGA</h1><p>第182回ライブ 2099年1月2 日 東京都内</p>");
    return;
  }

  if (request.url === "/dot-date-event") {
    response.setHeader("Content-Type", "text/html; charset=utf-8");
    response.end("<title>TEST METAL live</title><h1>TEST METAL</h1><p>2099年1月2 日 東京都 TEST HALL Heavy metal live</p>");
    return;
  }

  if (request.url === "/explicit-pop-event") {
    response.setHeader("Content-Type", "text/html; charset=utf-8");
    response.end("<title>TEST POP ACT Official Live</title><h1>TEST POP ACT TEST POP ROCK ACT</h1><p>2099-01-02 Tokyo TEST POP HALL</p><p>日本のポップ・ロック・バンド</p>");
    return;
  }

  if (request.url === "/talk-event") {
    response.setHeader("Content-Type", "text/html; charset=utf-8");
    response.end("<title>伊藤政則の遺言 Vol.25</title><h1>伊藤政則の遺言 Vol.25</h1><p>日本のメタル・ゴッドがHM/HRの歴史を語り尽くす話題のトークイベント。2099-12-15 東京都 文京シビックホール 小ホール。</p>");
    return;
  }

  if (request.url === "/reggae-event") {
    response.setHeader("Content-Type", "text/html; charset=utf-8");
    response.end("<title>Ragga Channel</title><h1>Ragga Channel</h1><p>2099-12-27 東京都 SOCORE FACTORY。Reggae and Dancehall party.</p>");
    return;
  }

  if (request.url === "/ambiguous-japan-event") {
    response.setHeader("Content-Type", "text/html; charset=utf-8");
    response.end("<title>SEX MACHINEGUNS Official schedule</title><h1>SEX MACHINEGUNS</h1><p>2099-01-02 仙台 MACANA</p>");
    return;
  }

  if (request.url === "/foreign-only-event") {
    response.setHeader("Content-Type", "text/html; charset=utf-8");
    response.end("<title>NEMOPHILA North America Tour 2026</title><h1>NEMOPHILA</h1><p>North America Tour 2026: Chicago, Toronto, New York</p>");
    return;
  }

  if (request.url === "/wrong-location-event") {
    response.setHeader("Content-Type", "text/html; charset=utf-8");
    response.end("<title>KEEP IT TRUE JAPAN 2027</title><h1>KEEP IT TRUE JAPAN 2027</h1><p>November 11 Koenji High, Tokyo; November 12-13 Club Citta, Kawasaki; November 14 Serbian Night, Kawasaki.</p>");
    return;
  }

  if (request.url === "/v1/chat/completions" && request.method === "POST") {
    let body = "";
    for await (const chunk of request) body += chunk;
    receivedRequest = { headers: request.headers, body: JSON.parse(body) };
    requestHistory.push(receivedRequest);
    if (receivedRequest.body.model !== "fixture-reviewer") receivedRequestCount += 1;
    const shouldTimeout = receivedRequest.body.model === "timeout-model" ||
      (receivedRequest.body.model === "partial-timeout-model" && ++partialTimeoutRequestCount === 2);
    const isMalformedJsonFixture = ["malformed-json-model", "persistently-malformed-json-model"].includes(receivedRequest.body.model);
    const malformedJsonAttempt = isMalformedJsonFixture ? ++malformedJsonRequestCount : 0;
    const shouldReturnMalformedJson = receivedRequest.body.model === "malformed-json-model"
      ? malformedJsonAttempt === 1
      : receivedRequest.body.model === "persistently-malformed-json-model" && malformedJsonAttempt <= 2;
    if (shouldTimeout) {
      response.writeHead(200, { "Content-Type": "text/event-stream" });
      response.flushHeaders();
      response.on("close", () => {
        timedOutConnectionClosed = true;
      });
      return;
    }

    const isKnownBandCase = receivedRequest.body.model === "auto-adopt-model" || receivedRequest.body.model === "mismatch-model";
    const sourcePath = isKnownBandCase ? "known-band-event"
      : receivedRequest.body.model === "member-alias-duplicate-model" ? "member-alias-duplicate-event"
        : receivedRequest.body.model === "baseball-event-model" ? "baseball-event"
        : receivedRequest.body.model === "undated-kit-duplicate-model" ? "undated-kit-event"
          : receivedRequest.body.model === "numbered-pending-model" ? "numbered-pending-event"
          : receivedRequest.body.model === "dot-date-model" ? "dot-date-event"
          : receivedRequest.body.model === "historical-scope-model" ? "historical-metal-event"
          : receivedRequest.body.model === "talk-event-model" ? "talk-event"
        : receivedRequest.body.model === "reggae-model" ? "reggae-event"
        : receivedRequest.body.model === "non-heavy-model" ? "non-heavy-event"
            : receivedRequest.body.model === "corrupt-model" ? "corrupt-event"
              : receivedRequest.body.model === "foreign-only-model" ? "foreign-only-event"
                : receivedRequest.body.model === "wrong-location-model" ? "wrong-location-event"
                  : ["ambiguous-japan-model", "known-venue-location-model"].includes(receivedRequest.body.model) ? "ambiguous-japan-event"
                    : ["explicit-pop-model", "explicit-pop-rock-model"].includes(receivedRequest.body.model) ? "explicit-pop-event" : "official-event";
    const promptSourceUrl = receivedRequest.body.messages[1].content.match(
      /http:\/\/127\.0\.0\.1:\d+\/(?:official-event(?:-\d+)?|split-date-event|baseball-event|undated-kit-event|non-heavy-event|corrupt-event|foreign-only-event|wrong-location-event|ambiguous-japan-event|explicit-pop-event|talk-event|reggae-event|historical-metal-event|dot-date-event|numbered-pending-event)/,
    )?.[0];
    const sourceUrl = `http://127.0.0.1:${server.address().port}/${sourcePath}`;
    const groundedSourceUrl = isKnownBandCase || ["foreign-only-model", "wrong-location-model", "ambiguous-japan-model", "known-venue-location-model"].includes(receivedRequest.body.model)
      ? sourceUrl
      : promptSourceUrl ?? sourceUrl;
    const candidate = receivedRequest.body.model === "qa-reject-model"
      ? {
          id: "qa-reject-2099-01-02",
          artists: ["TEST METAL"],
          tourName: "TEST METAL JAPAN TOUR 2099",
          date: "2099-01-02",
          prefecture: "東京都",
          venue: "東京 TEST HALL",
          genres: ["Heavy Metal"],
          isInternational: false,
          sourceUrl: groundedSourceUrl,
          sourceType: "promoter",
          sourceName: "QA Reject Fixture",
          confidence: "high",
          reviewNotes: "fixture",
        }
      : receivedRequest.body.model === "numbered-pending-model"
      ? receivedRequest.body.messages[1].content.includes("One upcoming numbered live entry")
        ? {
            id: "saiseiga-numbered-2099-01-02",
            artists: ["SAISEIGA", "HELL FREEZES OVER"],
            tourName: "OLD SHOW",
            date: "2099-01-02",
            prefecture: "大阪府",
            venue: "OLD HALL",
            ticketUrl: groundedSourceUrl,
            ticketLinks: [{ provider: "eplus", url: groundedSourceUrl }],
            genres: ["Heavy Metal"],
            isInternational: false,
            sourceUrl: groundedSourceUrl,
            sourceType: "band_official",
            sourceName: "SAISEIGA official live",
            confidence: "low",
            reviewNotes: "詳細未発表。",
          }
        : null
      : receivedRequest.body.model === "dot-date-model"
      ? {
          id: "test-metal-dot-date-2099-01-02",
          artists: ["TEST METAL"],
          tourName: "TEST METAL LIVE",
          date: "2099-01-02",
          prefecture: "東京都",
          venue: "TEST HALL",
          genres: ["Heavy Metal"],
          isInternational: false,
          sourceUrl: groundedSourceUrl,
          sourceType: "band_official",
          sourceName: "TEST METAL official schedule",
          confidence: "high",
          reviewNotes: "fixture",
        }
      : receivedRequest.body.model === "historical-scope-model"
      ? {
          id: "test-act-history-metal-2099-01-02",
          artists: ["TEST ACT"],
          tourName: null,
          date: "2099-01-02",
          prefecture: "東京都",
          venue: "TEST HALL",
          genres: ["Heavy Metal"],
          isInternational: false,
          sourceUrl: groundedSourceUrl,
          sourceType: "band_official",
          sourceName: "TEST ACT official schedule",
          confidence: "high",
          reviewNotes: "fixture",
        }
      : receivedRequest.body.model === "talk-event-model"
      ? {
          id: "ito-masatsugu-talk-event-2099-12-15",
          artists: ["伊藤政則"],
          tourName: "遺言 Vol.25",
          date: "2099-12-15",
          prefecture: "東京都",
          venue: "文京シビックホール 小ホール",
          genres: ["Heavy Metal"],
          isInternational: false,
          sourceUrl: groundedSourceUrl,
          sourceType: "ticket",
          sourceName: "Official ticket page",
          confidence: "high",
          reviewNotes: "Official event listing.",
        }
      : receivedRequest.body.model === "reggae-model"
      ? {
          id: "ragga-channel-2099-12-27",
          artists: ["U-Key"],
          tourName: "Ragga Channel",
          date: "2099-12-27",
          prefecture: "東京都",
          venue: "SOCORE FACTORY",
          genres: ["Reggae"],
          isInternational: false,
          sourceUrl: groundedSourceUrl,
          sourceType: "venue",
          sourceName: "Official venue",
          confidence: "high",
          reviewNotes: "Official event listing.",
        }
      : receivedRequest.body.model === "split-date-model"
      ? {
          id: "knosis-split-calendar-date-2099-02-23",
          artists: ["KNOSIS"],
          tourName: "KNOSIS EXDEUS RELEASE SHOW",
          date: "2099-02-23",
          prefecture: "神奈川県",
          venue: "CLUB CITTA",
          genres: ["Metalcore"],
          isInternational: false,
          sourceUrl: groundedSourceUrl,
          sourceType: "promoter",
          sourceName: "Club Citta",
          confidence: "high",
          reviewNotes: "Official event listing.",
        }
      : receivedRequest.body.model === "member-alias-duplicate-model"
      ? {
          id: "test-ningen-isu-member-event-2026-12-20",
          artists: ["人間椅子"],
          tourName: null,
          date: "2026-12-20",
          prefecture: "神奈川県",
          venue: "CLUB CITTA’",
          genres: ["Heavy Metal"],
          isInternational: false,
          sourceUrl: groundedSourceUrl,
          sourceType: "band_official",
          sourceName: "人間椅子 official schedule",
          confidence: "high",
          reviewNotes: "鈴木研一が出演する年末イベント。",
        }
      : receivedRequest.body.model === "baseball-event-model"
      ? {
          id: "manaka-baseball-talk-2099",
          artists: ["真中満"],
          tourName: "真中満 WINTER EVENT 2099",
          date: "2099-01-02",
          prefecture: "東京都",
          venue: "TEST HALL",
          genres: ["Heavy Music"],
          isInternational: false,
          sourceUrl: groundedSourceUrl,
          sourceType: "ticket",
          sourceName: "Ticket listing",
          confidence: "high",
          reviewNotes: "fixture",
        }
      : receivedRequest.body.model === "undated-kit-duplicate-model"
      ? {
          id: "keep-it-true-japan-2027-undated-duplicate",
          artists: ["KEEP IT TRUE"],
          tourName: null,
          date: null,
          prefecture: null,
          venue: null,
          genres: ["Heavy Metal"],
          isInternational: true,
          sourceUrl: groundedSourceUrl,
          sourceType: "promoter",
          sourceName: "CHROSH Bookings",
          confidence: "low",
          reviewNotes: "fixture",
        }
      : ["explicit-pop-model", "explicit-pop-rock-model"].includes(receivedRequest.body.model)
      ? {
          id: receivedRequest.body.model === "explicit-pop-model" ? "test-pop-act-2099" : "test-pop-rock-act-2099",
          artists: [receivedRequest.body.model === "explicit-pop-model" ? "TEST POP ACT" : "TEST POP ROCK ACT"],
          tourName: receivedRequest.body.model === "explicit-pop-model" ? "TEST POP ACT Official Live" : "TEST POP ROCK ACT Official Live",
          date: "2099-01-02",
          prefecture: "東京都",
          venue: "TEST POP HALL",
          genres: receivedRequest.body.model === "explicit-pop-model" ? ["Pop"] : ["ジャンル未確認"],
          isInternational: false,
          sourceUrl: groundedSourceUrl,
          sourceType: "band_official",
          sourceName: "TEST POP ACT official",
          confidence: "high",
          reviewNotes: "Pop concert.",
        }
      : ["ambiguous-japan-model", "known-venue-location-model"].includes(receivedRequest.body.model)
      ? {
          id: receivedRequest.body.model === "ambiguous-japan-model" ? "sex-machineguns-sendai-2099" : "sex-machineguns-sendai-known-2099",
          artists: ["SEX MACHINEGUNS"],
          tourName: "SEX MACHINEGUNS Live 2099",
          date: "2099-01-02",
          prefecture: receivedRequest.body.model === "ambiguous-japan-model" ? "青森県" : "宮城県",
          venue: "MACANA",
          genres: ["Heavy Metal"],
          isInternational: false,
          sourceUrl: groundedSourceUrl,
          sourceType: "venue",
          sourceName: "Venue schedule",
          confidence: "high",
          reviewNotes: "Official schedule.",
        }
      : receivedRequest.body.model === "scope-model"
      ? {
          id: "test-ambiguous-domestic-2099",
          artists: ["MIZU NO YUME"],
          tourName: "Riverside Live",
          date: "2099-01-02",
          prefecture: "東京都",
          venue: "TEST HALL",
          genres: [],
          isInternational: false,
          sourceUrl: groundedSourceUrl,
          sourceType: "manual",
          sourceName: "Community event listing",
          confidence: "medium",
          reviewNotes: "会場主催イベントで日付・出演者を確認。",
        }
      : receivedRequest.body.model === "non-heavy-model"
      ? {
          id: "wave-to-earth-non-heavy-2099",
          artists: ["wave to earth"],
          tourName: "the pieces tour",
          date: "2099-01-02",
          prefecture: "東京都",
          venue: "TEST HALL",
          genres: ["Heavy Music"],
          isInternational: true,
          sourceUrl: groundedSourceUrl,
          sourceType: "promoter",
          sourceName: "Official promoter",
          confidence: "high",
          reviewNotes: "heavy music",
        }
      : receivedRequest.body.model === "corrupt-model"
      ? {
          id: "corrupt-band-2099",
          artists: ["�{�{�_��"],
          tourName: "�N���R����z�[�� tour",
          date: "2099-01-02",
          prefecture: "愛知県",
          venue: "�N���R����z�[��",
          genres: [],
          isInternational: false,
          sourceUrl: groundedSourceUrl,
          sourceType: "promoter",
          sourceName: "Official promoter",
          confidence: "high",
          reviewNotes: "verify",
        }
      : receivedRequest.body.model === "foreign-only-model"
      ? {
          id: "nemophila-north-america-without-japan-date",
          artists: ["NEMOPHILA"],
          tourName: "NEMOPHILA North America Tour 2026",
          date: null,
          prefecture: null,
          venue: null,
          genres: ["Power Metal"],
          isInternational: true,
          sourceUrl: groundedSourceUrl,
          sourceType: "band_official",
          sourceName: "NEMOPHILA official live",
          confidence: "medium",
          reviewNotes: "North American tour announcement.",
        }
      : receivedRequest.body.model === "wrong-location-model"
      ? {
          id: "keep-it-true-wrong-japan-date-and-venue",
          artists: ["KEEP IT TRUE"],
          tourName: "KEEP IT TRUE JAPAN 2027",
          date: "2027-02-07",
          prefecture: "大阪府",
          venue: "大阪城ホール",
          genres: ["Heavy Metal"],
          isInternational: true,
          sourceUrl: groundedSourceUrl,
          sourceType: "promoter",
          sourceName: "Official promoter",
          confidence: "high",
          reviewNotes: "Japan festival.",
        }
      : isKnownBandCase
      ? {
          id: "sex-machineguns-2099-aichi-test",
          artists: ["SEX MACHINEGUNS", "UNVERIFIED BAND"],
          tourName: "HEAVY METAL COMMANDER 2099",
          date: "2099-01-02",
          prefecture: receivedRequest.body.model === "mismatch-model" ? "京都府" : "愛知県",
          venue: receivedRequest.body.model === "mismatch-model" ? "Zepp Nagoya" : "TEST HALL",
          genres: ["Heavy Metal"],
          isInternational: false,
          ticketUrl: "https://unverified.example/ticket",
          ticketLinks: [{ provider: "other", url: "https://unverified.example/ticket" }],
          sourceUrl: groundedSourceUrl,
          sourceType: "ticket",
          sourceName: "Official ticket page",
          confidence: "high",
          reviewNotes: "source verified",
        }
      : {
          id: "test-metal-2099-tokyo",
          artists: ["TEST METAL"],
          tourName: "JAPAN TOUR 2099",
          date: "2099-01-02",
          prefecture: "東京都",
          venue: "TEST HALL",
          genres: ["Heavy Metal"],
          isInternational: true,
          sourceUrl: groundedSourceUrl,
          sourceType: "promoter",
          sourceName: "Official promoter",
          confidence: "high",
          reviewNotes: "公式ページで全日程確認済み。",
        };
    const reviewerIds = [...receivedRequest.body.messages[1].content.matchAll(/"id":"([^"]+)"/g)]
      .map((match) => match[1]);
    const isAmbiguousLocationReview = receivedRequest.body.messages[1].content.includes('"prefecture":"青森県"');
    const isQaRejectReview = receivedRequest.body.messages[1].content.includes("\"sourceName\":\"QA Reject Fixture\"");
    const content = receivedRequest.body.model === "fixture-reviewer"
      ? JSON.stringify({
          decision: isAmbiguousLocationReview ? "codex_review" : isQaRejectReview ? "reject" : "supported",
          reason: isAmbiguousLocationReview
            ? "fixture QA: genre evidence is missing"
            : isQaRejectReview
              ? "fixture QA rejected the event"
              : reviewerIds.length > 0 ? "fixture reviewer passed" : "fixture reviewer received one candidate",
        })
      : shouldReturnMalformedJson ? "{\"candidates\": [}" : JSON.stringify({ candidates: candidate ? [candidate] : [] });
    response.writeHead(200, { "Content-Type": "text/event-stream" });
    response.write(`data: ${JSON.stringify({ choices: [{ delta: { content } }] })}\n\n`);
    response.end("data: [DONE]\n\n");
    return;
  }

  response.writeHead(404).end();
});

try {
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const port = server.address().port;
  const input = path.join(temp, "research-links.md");
  const report = path.join(temp, "candidate-report.md");
  const stopScript = path.join(temp, "ollama-fixture");
  const stopLog = path.join(temp, "ollama-stop.log");
  const candidateFile = new URL("../src/data/candidate_events.ts", import.meta.url);
  candidatesBeforeTimeout = await readFile(candidateFile, "utf8");
  const eventsFile = new URL("../src/data/events.ts", import.meta.url);
  eventsBeforeTests = await readFile(eventsFile, "utf8");
  await writeFile(input, `#### Official promoter\n\n- TEST METAL JAPAN TOUR 2099 live\nhttp://127.0.0.1:${port}/official-event\n`);
  await writeFile(stopScript, '#!/bin/sh\nprintf "%s\\n" "$@" > "$OLLAMA_STOP_LOG"\n');
  await chmod(stopScript, 0o755);

  await run(
    process.execPath,
    ["--experimental-strip-types", "--disable-warning=MODULE_TYPELESS_PACKAGE_JSON", "scripts/research-candidates.mjs", `--input=${input}`, `--report=${report}`],
    {
      cwd: new URL("..", import.meta.url),
      env: {
        ...process.env,
        OPENAI_API_KEY: "",
        CANDIDATE_LLM_API_KEY: "",
        CANDIDATE_LLM_BASE_URL: `http://127.0.0.1:${port}/v1`,
        CANDIDATE_LLM_MODEL: "fixture-model",
        CANDIDATE_REVIEW_LLM_MODEL: "fixture-reviewer",
      },
    },
  );

  assert.ok(receivedRequest, "local candidate LLM was called");
  assert.equal(requestHistory.length, 2, "generator and independent reviewer are called separately");
  const generatorRequest = requestHistory[0];
  const reviewerRequest = requestHistory[1];
  assert.equal(generatorRequest.headers.authorization, undefined, "localhost does not require an API key");
  assert.equal(generatorRequest.body.model, "fixture-model");
  assert.equal(reviewerRequest.body.model, "fixture-reviewer");
  assert.equal(generatorRequest.body.stream, true);
  assert.equal(generatorRequest.body.reasoning_effort, "none");
  assert.ok(generatorRequest.body.max_tokens > 3072 && generatorRequest.body.max_tokens <= 4096, "available context is allocated to concise model output");
  assert.match(generatorRequest.body.messages[0].content, /\/no_think/);
  assert.match(JSON.stringify(generatorRequest.body.messages), /direct ticket purchase\/application URL/, "the model receives ticket-link grounding rules");
  assert.match(JSON.stringify(generatorRequest.body.messages), /explicitly state the current status/, "the model must ground ticket availability in captured pages");
  assert.match(JSON.stringify(generatorRequest.body.messages), /Do not infer it from a venue name/, "the model must not guess a prefecture from the venue name");
  assert.match(JSON.stringify(generatorRequest.body.messages), /Only create candidates for events in Japan/, "the model must exclude foreign-only tours");
  assert.match(JSON.stringify(generatorRequest.body.messages), /Every non-null event date, venue, and prefecture must be visible/, "event location fields must be grounded in the captured source");
  assert.match(JSON.stringify(generatorRequest.body.messages), /treat each event entry or card as a separate evidence unit/, "neighboring event cards must not share event details");
  assert.match(reviewerRequest.body.messages[0].content, /independent event-data reviewer/);
  assert.match(reviewerRequest.body.messages[1].content, /test-metal-2099-01-02-[a-z0-9-]+/);
  assert.match(reviewerRequest.body.messages[1].content, /候補は1件だけ/);
  assert.match(reviewerRequest.body.messages[1].content, /decision/);
  assert.deepEqual(generatorRequest.body.response_format, { type: "json_object" });
  const reportText = await readFile(report, "utf8");
  assert.match(reportText, /生成モデル: fixture-model/);
  assert.match(reportText, /独立QAモデル: fixture-reviewer/);
  assert.match(reportText, /test-metal-2099-01-02-[a-z0-9-]+/);
  assert.match(reportText, /supported: fixture reviewer passed/);

  const qaRejectReport = path.join(temp, "qa-reject-report.md");
  await run(
    process.execPath,
    ["--experimental-strip-types", "--disable-warning=MODULE_TYPELESS_PACKAGE_JSON", "scripts/research-candidates.mjs", "--input=" + input, "--report=" + qaRejectReport],
    {
      cwd: new URL("..", import.meta.url),
      env: {
        ...process.env,
        OPENAI_API_KEY: "",
        CANDIDATE_LLM_API_KEY: "",
        CANDIDATE_LLM_BASE_URL: "http://127.0.0.1:" + port + "/v1",
        CANDIDATE_LLM_MODEL: "qa-reject-model",
        CANDIDATE_REVIEW_LLM_MODEL: "fixture-reviewer",
      },
    },
  );
  const qaRejectText = await readFile(qaRejectReport, "utf8");
  assert.match(qaRejectText, /追加候補数: 0/, "an independent QA rejection is excluded");
  assert.match(qaRejectText, /Open-weight QA reject — fixture QA rejected the event/, "the QA rejection is reported without crashing");

  const oversizedSummaryInput = path.join(temp, "oversized-summary-links.md");
  const oversizedSummaryReport = path.join(temp, "oversized-summary-report.md");
  await writeFile(oversizedSummaryInput, "#### Official promoter\\n\\n- TEST METAL JAPAN TOUR 2099\\nhttp://127.0.0.1:" + port + "/oversized-summary-event\\n");
  await run(
    process.execPath,
    ["--experimental-strip-types", "--disable-warning=MODULE_TYPELESS_PACKAGE_JSON", "scripts/research-candidates.mjs", "--input=" + oversizedSummaryInput, "--report=" + oversizedSummaryReport, "--prompt-token-budget=3400"],
    {
      cwd: new URL("..", import.meta.url),
      env: {
        ...process.env,
        OPENAI_API_KEY: "",
        CANDIDATE_LLM_API_KEY: "",
        CANDIDATE_LLM_BASE_URL: "http://127.0.0.1:" + port + "/v1",
        CANDIDATE_LLM_MODEL: "fixture-model",
      },
    },
  );
  const oversizedSummaryText = await readFile(oversizedSummaryReport, "utf8");
  assert.match(oversizedSummaryText, /test-metal-2099-01-02-[a-z0-9-]+/, "a page with oversized metadata is compacted and processed");

  const splitDateInput = path.join(temp, "split-date-links.md");
  const splitDateReport = path.join(temp, "split-date-report.md");
  await writeFile(
    splitDateInput,
    [
      "#### Club Citta official event",
      "",
      "- KNOSIS 2/23 EXDEUS RELEASE SHOW",
      "http://127.0.0.1:" + port + "/split-date-event",
      "",
    ].join(String.fromCharCode(10)),
  );
  await run(
    process.execPath,
    ["--experimental-strip-types", "--disable-warning=MODULE_TYPELESS_PACKAGE_JSON", "scripts/research-candidates.mjs", "--input=" + splitDateInput, "--report=" + splitDateReport],
    {
      cwd: new URL("..", import.meta.url),
      env: {
        ...process.env,
        OPENAI_API_KEY: "",
        CANDIDATE_LLM_API_KEY: "",
        CANDIDATE_LLM_BASE_URL: "http://127.0.0.1:" + port + "/v1",
        CANDIDATE_LLM_MODEL: "split-date-model",
      },
    },
  );
  const splitDateReportText = await readFile(splitDateReport, "utf8");
  assert.match(splitDateReportText, /knosis-2099-02-23-[a-z0-9-]+/, "a month-day-year date split by calendar markup remains valid evidence");

  const batchInput = path.join(temp, "batch-research-links.md");
  await writeFile(
    batchInput,
    Array.from({ length: 16 }, (_, index) =>
      "#### Official promoter " + (index + 1) + "\n\n- TEST METAL JAPAN TOUR 2099\nhttp://127.0.0.1:" +
        port + "/official-event-" + index,
    ).join("\n") + "\n",
  );
  receivedRequest = null;
  receivedRequestCount = 0;
  await run(
    process.execPath,
    [
      "--experimental-strip-types",
      "--disable-warning=MODULE_TYPELESS_PACKAGE_JSON",
      "scripts/research-candidates.mjs",
      "--input=" + batchInput,
      "--report=" + report,
      "--prompt-token-budget=" + batchPromptTokenBudget,
    ],
    {
      cwd: new URL("..", import.meta.url),
      env: {
        ...process.env,
        OPENAI_API_KEY: "",
        CANDIDATE_LLM_API_KEY: "",
        CANDIDATE_LLM_BASE_URL: "http://127.0.0.1:" + port + "/v1",
        CANDIDATE_LLM_MODEL: "fixture-model",
      },
    },
  );
  assert.ok(receivedRequestCount > 1, "oversized prompts are split into separate model requests");
  const batchReport = await readFile(report, "utf8");
  const reportedBatchCount = Number(batchReport.match(/モデル入力バッチ数: (\d+)/)?.[1]);
  assert.equal(reportedBatchCount, receivedRequestCount, "the report matches the number of model requests");
  const maxBatchTokens = Number(batchReport.match(/1バッチ最大プロンプト概算: ([0-9,]+) tokens/)?.[1]?.replaceAll(",", ""));
  assert.ok(maxBatchTokens <= batchPromptTokenBudget, "each prompt stays within the configured token budget");
  assert.match(batchReport, /test-metal-2099-01-02-[a-z0-9-]+/);

  receivedRequest = null;
  await run(
    process.execPath,
    ["--experimental-strip-types", "--disable-warning=MODULE_TYPELESS_PACKAGE_JSON", "scripts/research-candidates.mjs", "--input=" + input, "--report=" + report, "--write"],
    {
      cwd: new URL("..", import.meta.url),
      env: {
        ...process.env,
        OPENAI_API_KEY: "",
        CANDIDATE_LLM_API_KEY: "",
        CANDIDATE_LLM_BASE_URL: "http://127.0.0.1:" + port + "/v1",
        CANDIDATE_LLM_MODEL: "scope-model",
      },
    },
  );
  const scopeReport = await readFile(report, "utf8");
  assert.match(scopeReport, /mizu-no-yume-2099-01-02-/, "an ambiguous domestic event with concrete facts remains reviewable");
  assert.match(scopeReport, /low \/ Community event listing/, "scope uncertainty downgrades confidence");
  assert.match(scopeReport, /対象範囲要確認/, "the report calls out scope review");
  const scopeCandidateFile = await readFile(candidateFile, "utf8");
  const scopeCandidateBlock = scopeCandidateFile.match(/id: "mizu-no-yume-2099-01-02-[a-z0-9-]+"([\s\S]*?)\n    \},/)?.[1] ?? "";
  assert.match(scopeCandidateBlock, /genres: \[\s*"ジャンル未確認"/, "an unknown genre is not fabricated as Heavy Metal");
  await writeFile(candidateFile, candidatesBeforeTimeout);

  const scopeRejectionInput = path.join(temp, "scope-rejection-links.md");
  for (const [fixtureModel, expectedReason] of [
    ["non-heavy-model", /ポップ／インディー等の明示/],
    ["corrupt-model", /文字化けにより出演者・会場を確認できない/],
  ]) {
    await writeFile(scopeRejectionInput, `#### Official promoter\n\n- test page\nhttp://127.0.0.1:${port}/${fixtureModel === "non-heavy-model" ? "non-heavy-event" : "corrupt-event"}\n`);
    await run(
      process.execPath,
      ["--experimental-strip-types", "--disable-warning=MODULE_TYPELESS_PACKAGE_JSON", "scripts/research-candidates.mjs", "--input=" + scopeRejectionInput, "--report=" + report],
      {
        cwd: new URL("..", import.meta.url),
        env: {
          ...process.env,
          OPENAI_API_KEY: "",
          CANDIDATE_LLM_API_KEY: "",
          CANDIDATE_LLM_BASE_URL: "http://127.0.0.1:" + port + "/v1",
          CANDIDATE_LLM_MODEL: fixtureModel,
        },
      },
    );
    const rejectionReport = await readFile(report, "utf8");
    assert.match(rejectionReport, /追加候補数: 0/, fixtureModel + " is rejected");
    assert.match(rejectionReport, expectedReason, fixtureModel + " rejection reason is reported");
  }

  const talkRejectionInput = path.join(temp, "talk-rejection-links.md");
  await writeFile(talkRejectionInput, "#### Official promoter\n\n- test page\nhttp://127.0.0.1:" + port + "/talk-event\n");
  await run(
    process.execPath,
    ["--experimental-strip-types", "--disable-warning=MODULE_TYPELESS_PACKAGE_JSON", "scripts/research-candidates.mjs", "--input=" + talkRejectionInput, "--report=" + report],
    {
      cwd: new URL("..", import.meta.url),
      env: {
        ...process.env,
        OPENAI_API_KEY: "",
        CANDIDATE_LLM_API_KEY: "",
        CANDIDATE_LLM_BASE_URL: "http://127.0.0.1:" + port + "/v1",
        CANDIDATE_LLM_MODEL: "talk-event-model",
      },
    },
  );
  const talkRejectionReport = await readFile(report, "utf8");
  assert.match(talkRejectionReport, /追加候補数: 0/, "a metal artist speaking at a talk event is rejected");
  assert.match(talkRejectionReport, /トーク・講演等のイベントで、音楽ライブ演奏の根拠がない/, "the talk event rejection is explained");

  const japanLocationRejectionInput = path.join(temp, "japan-location-rejection-links.md");
  for (const [fixtureModel, fixtureUrl, expectedReason] of [
    ["foreign-only-model", "foreign-only-event", /日本公演の告知が確認できない/],
    ["wrong-location-model", "wrong-location-event", /候補の日付が確認できない/],
  ]) {
    await writeFile(japanLocationRejectionInput, `#### Official promoter\n\n- ${fixtureModel === "foreign-only-model" ? "NEMOPHILA North America Tour 2026" : "KEEP IT TRUE JAPAN 2027"}\nhttp://127.0.0.1:${port}/${fixtureUrl}\n`);
    await run(
      process.execPath,
      ["--experimental-strip-types", "--disable-warning=MODULE_TYPELESS_PACKAGE_JSON", "scripts/research-candidates.mjs", "--input=" + japanLocationRejectionInput, "--report=" + report],
      {
        cwd: new URL("..", import.meta.url),
        env: {
          ...process.env,
          OPENAI_API_KEY: "",
          CANDIDATE_LLM_API_KEY: "",
          CANDIDATE_LLM_BASE_URL: "http://127.0.0.1:" + port + "/v1",
          CANDIDATE_LLM_MODEL: fixtureModel,
        },
      },
    );
    const locationRejectionReport = await readFile(report, "utf8");
    assert.match(locationRejectionReport, /追加候補数: 0/, fixtureModel + " must not create a non-Japan or ungrounded event");
    assert.match(locationRejectionReport, expectedReason, fixtureModel + " rejection reason is reported");
  }

  const satanCandidate = { artists: ["SATAN"] };
  const ticketSummary = { url: "https://chrosh.theshop.jp/items/133738182" };
  const satanBandcampSummary = {
    url: "https://satanuk.bandcamp.com/album/suspended-sentence",
    title: "SATAN - Suspended Sentence",
    headings: ["SATAN"],
    description: "NWOBHM titans",
  };
  const metalKeywords = ["metal", "heavy", "nwobhm", "new wave of british heavy metal"];
  assert.equal(hasOfficialBandMetalEvidence(satanCandidate, [ticketSummary, satanBandcampSummary], ticketSummary, metalKeywords), true, "matching official Bandcamp genre evidence supports an official ticket event");
  assert.equal(hasOfficialBandMetalEvidence({ artists: ["OTHER BAND"] }, [ticketSummary, satanBandcampSummary], ticketSummary, metalKeywords), false, "a different Bandcamp artist cannot establish scope");
  assert.equal(hasOfficialBandMetalEvidence(satanCandidate, [ticketSummary, { ...satanBandcampSummary, url: "https://example.com/satan" }], ticketSummary, metalKeywords), false, "an unrelated host cannot establish official band evidence");
  assert.equal(hasOfficialBandMetalEvidence(satanCandidate, [ticketSummary, { ...satanBandcampSummary, description: "Alternative pop" }], ticketSummary, metalKeywords), false, "a Bandcamp page without heavy-music evidence cannot establish scope");

  receivedRequest = null;
  await assert.rejects(
    run(
      process.execPath,
      ["--experimental-strip-types", "--disable-warning=MODULE_TYPELESS_PACKAGE_JSON", "scripts/research-candidates.mjs", `--input=${input}`],
      {
        cwd: new URL("..", import.meta.url),
        env: {
          ...process.env,
          OPENAI_API_KEY: "",
          CANDIDATE_LLM_API_KEY: "",
          CANDIDATE_LLM_BASE_URL: `http://127.0.0.1:${port}/v1`,
          CANDIDATE_LLM_MODEL: "timeout-model",
          CANDIDATE_LLM_TIMEOUT_MS: "100",
          OLLAMA_CLI_PATH: stopScript,
          OLLAMA_STOP_LOG: stopLog,
        },
      },
    ),
    (error) => {
      assert.match(error.stderr, /stage=llm status=failed model=timeout-model .*reason=timeout/);
      assert.match(error.stderr, /Candidate LLM request timed out after 100ms/);
      return true;
    },
  );
  assert.ok(timedOutConnectionClosed, "the timed-out streaming request was cancelled");
  assert.equal(await readFile(stopLog, "utf8"), "stop\ntimeout-model\n", "a timed-out local model is stopped");
  assert.equal(
    await readFile(candidateFile, "utf8"),
    candidatesBeforeTimeout,
    "a timed-out run does not write partial candidates",
  );

  receivedRequest = null;
  receivedRequestCount = 0;
  partialTimeoutRequestCount = 0;
  const partialReport = path.join(temp, "partial-candidate-report.md");
  await run(
    process.execPath,
    [
      "--experimental-strip-types",
      "--disable-warning=MODULE_TYPELESS_PACKAGE_JSON",
      "scripts/research-candidates.mjs",
      "--input=" + batchInput,
      "--report=" + partialReport,
      "--write",
      "--prompt-token-budget=" + batchPromptTokenBudget,
    ],
    {
      cwd: new URL("..", import.meta.url),
      env: {
        ...process.env,
        OPENAI_API_KEY: "",
        CANDIDATE_LLM_API_KEY: "",
        CANDIDATE_LLM_BASE_URL: "http://127.0.0.1:" + port + "/v1",
        CANDIDATE_LLM_MODEL: "partial-timeout-model",
        CANDIDATE_LLM_TIMEOUT_MS: "100",
        OLLAMA_CLI_PATH: stopScript,
        OLLAMA_STOP_LOG: stopLog,
      },
    },
  );
  const candidateFileAfterPartial = await readFile(candidateFile, "utf8");
  const partialReportText = await readFile(partialReport, "utf8");
  assert.notEqual(candidateFileAfterPartial, candidatesBeforeTimeout, "completed batches survive a later timeout");
  assert.match(candidateFileAfterPartial, /test-metal-2099-01-02-[a-z0-9-]+/);
  assert.match(partialReportText, /バッチ実行・完了数: 2 \/ 1/);
  assert.match(partialReportText, /失敗バッチ: 2 \/ \d+/);
  assert.match(partialReportText, /LLM batch 2 failed/);
  await writeFile(candidateFile, candidatesBeforeTimeout);

  receivedRequestCount = 0;
  malformedJsonRequestCount = 0;
  await run(
    process.execPath,
    [
      "--experimental-strip-types",
      "--disable-warning=MODULE_TYPELESS_PACKAGE_JSON",
      "scripts/research-candidates.mjs",
      "--input=" + batchInput,
      "--report=" + partialReport,
      "--prompt-token-budget=" + batchPromptTokenBudget,
    ],
    {
      cwd: new URL("..", import.meta.url),
      env: {
        ...process.env,
        OPENAI_API_KEY: "",
        CANDIDATE_LLM_API_KEY: "",
        CANDIDATE_LLM_BASE_URL: "http://127.0.0.1:" + port + "/v1",
        CANDIDATE_LLM_MODEL: "malformed-json-model",
      },
    },
  );
  const malformedJsonReport = await readFile(partialReport, "utf8");
  assert.ok(receivedRequestCount > 2, "the collector continues with later batches after a malformed model response");
  const malformedReportedBatchCount = Number(malformedJsonReport.match(/モデル入力バッチ数: (\d+)/)?.[1]);
  assert.equal(receivedRequestCount, malformedReportedBatchCount + 1, "a malformed JSON response is retried once");
  assert.doesNotMatch(malformedJsonReport, /LLM batch 1 failed/, "a successful retry clears the transient parse failure");
  assert.match(malformedJsonReport, /test-metal-2099-01-02-[a-z0-9-]+/, "successful retry and later batches contribute candidates");

  malformedJsonRequestCount = 0;
  const persistentMalformedRun = await run(
    process.execPath,
    [
      "--experimental-strip-types",
      "--disable-warning=MODULE_TYPELESS_PACKAGE_JSON",
      "scripts/research-candidates.mjs",
      "--input=" + batchInput,
      "--report=" + partialReport,
      "--prompt-token-budget=" + batchPromptTokenBudget,
    ],
    {
      cwd: new URL("..", import.meta.url),
      env: {
        ...process.env,
        OPENAI_API_KEY: "",
        CANDIDATE_LLM_API_KEY: "",
        CANDIDATE_LLM_BASE_URL: "http://127.0.0.1:" + port + "/v1",
        CANDIDATE_LLM_MODEL: "persistently-malformed-json-model",
      },
    },
  );
  const persistentMalformedReport = await readFile(partialReport, "utf8");
  assert.match(persistentMalformedReport, /LLM batch 1 failed/);
  assert.match(persistentMalformedReport, /detail=malformed_json/,
    "a persistent structured-response failure reports the parser error category");
  assert.match(persistentMalformedRun.stderr, /stage=llm status=failed model=persistently-malformed-json-model[^\n]*reason=malformed_json output_chars=\d+/,
    "execution logs classify invalid JSON and record output length");
  const firstMalformedFailureIndex = persistentMalformedRun.stderr.indexOf(
    "stage=llm status=failed model=persistently-malformed-json-model",
  );
  assert.ok(firstMalformedFailureIndex >= 0);
  assert.doesNotMatch(persistentMalformedRun.stderr.slice(0, firstMalformedFailureIndex),
    /stage=llm status=complete model=persistently-malformed-json-model/,
    "the malformed batch is not logged as complete before later batches run");
  assert.doesNotMatch(persistentMalformedReport, /detail=[^\n]*candidates/,
    "diagnostic details do not expose the model response body");
  await writeFile(candidateFile, candidatesBeforeTimeout);

  const dotDateInput = path.join(temp, "dot-date-links.md");
  await writeFile(dotDateInput, "#### Official band page\n\n- TEST METAL official schedule\nhttp://127.0.0.1:" + port + "/dot-date-event\n");
  await run(
    process.execPath,
    ["--experimental-strip-types", "--disable-warning=MODULE_TYPELESS_PACKAGE_JSON", "scripts/research-candidates.mjs", "--input=" + dotDateInput, "--report=" + report, "--write"],
    {
      cwd: new URL("..", import.meta.url),
      env: {
        ...process.env,
        OPENAI_API_KEY: "",
        CANDIDATE_LLM_API_KEY: "",
        CANDIDATE_LLM_BASE_URL: "http://127.0.0.1:" + port + "/v1",
        CANDIDATE_LLM_MODEL: "dot-date-model",
      },
    },
  );
  const dotDateReport = await readFile(report, "utf8");
  assert.match(dotDateReport, /test-metal-2099-01-02-[a-z0-9-]+/, "Japanese dates with whitespace before 日 are accepted as explicit date evidence");
  assert.match(dotDateReport, /追加候補数: 1/, "a dotted source date does not cause a false missing-date rejection");
  assert.match(dotDateReport, /test-metal-2099-01-02/, "a Japanese date with whitespace before 日 passes source-date validation");
  await writeFile(candidateFile, candidatesBeforeTimeout);

  requestHistory.length = 0;
  const numberedPendingInput = path.join(temp, "numbered-pending-links.md");
  await writeFile(numberedPendingInput, "#### SAISEIGA official live\n\n- SAISEIGA official live\nhttp://127.0.0.1:" + port + "/numbered-pending-event\n");
  await run(
    process.execPath,
    ["--experimental-strip-types", "--disable-warning=MODULE_TYPELESS_PACKAGE_JSON", "scripts/research-candidates.mjs", "--input=" + numberedPendingInput, "--report=" + report, "--write"],
    {
      cwd: new URL("..", import.meta.url),
      env: {
        ...process.env,
        OPENAI_API_KEY: "",
        CANDIDATE_LLM_API_KEY: "",
        CANDIDATE_LLM_BASE_URL: "http://127.0.0.1:" + port + "/v1",
        CANDIDATE_LLM_MODEL: "numbered-pending-model",
        CANDIDATE_REVIEW_LLM_MODEL: "fixture-reviewer",
      },
    },
  );
  const numberedPendingReport = await readFile(report, "utf8");
  assert.match(numberedPendingReport, /saiseiga-2099-01-02-[a-z0-9-]+/, "a sparse numbered official live entry is extracted by an event-scoped model call");
  assert.match(requestHistory[1].body.messages[1].content, /Confirmed date: 2099-01-02/, "the individual extraction prompt preserves the spaced Japanese date");
  assert.ok(requestHistory.some((item) => item.body.model === "fixture-reviewer"), "the extracted numbered show is sent for independent QA");
  assert.match(numberedPendingReport, /第182回ライブ/);
  assert.match(numberedPendingReport, /2099-01-02 \/ 東京都/);
  assert.doesNotMatch(numberedPendingReport, /HELL FREEZES OVER|OLD HALL|eplus/, "unsupported lineup, venue, and ticket links are stripped from a sparse numbered entry");
  await writeFile(candidateFile, candidatesBeforeTimeout);

  const historicalScopeInput = path.join(temp, "historical-scope-links.md");
  await writeFile(historicalScopeInput, "#### Official artist page\n\n- TEST ACT official schedule\nhttp://127.0.0.1:" + port + "/historical-metal-event\n");
  await run(
    process.execPath,
    ["--experimental-strip-types", "--disable-warning=MODULE_TYPELESS_PACKAGE_JSON", "scripts/research-candidates.mjs", "--input=" + historicalScopeInput, "--report=" + report, "--write"],
    {
      cwd: new URL("..", import.meta.url),
      env: {
        ...process.env,
        OPENAI_API_KEY: "",
        CANDIDATE_LLM_API_KEY: "",
        CANDIDATE_LLM_BASE_URL: "http://127.0.0.1:" + port + "/v1",
        CANDIDATE_LLM_MODEL: "historical-scope-model",
      },
    },
  );
  const historicalScopeReport = await readFile(report, "utf8");
  assert.match(historicalScopeReport, /追加候補数: 0/, "an old metal-related appearance cannot establish the current event's scope");
  assert.match(historicalScopeReport, /既知の対象アーティストも、ページ本文のメタル／ヘヴィ系根拠も確認できない/, "the report explains that only historical metal context was present");
  await writeFile(candidateFile, candidatesBeforeTimeout);

  const explicitPopInput = path.join(temp, "explicit-pop-links.md");
  await writeFile(explicitPopInput, "#### Official band page\n\n- TEST POP ACT Official Live\nhttp://127.0.0.1:" + port + "/explicit-pop-event\n");
  await run(
    process.execPath,
    ["--experimental-strip-types", "--disable-warning=MODULE_TYPELESS_PACKAGE_JSON", "scripts/research-candidates.mjs", "--input=" + explicitPopInput, "--report=" + report, "--write"],
    {
      cwd: new URL("..", import.meta.url),
      env: {
        ...process.env,
        OPENAI_API_KEY: "",
        CANDIDATE_LLM_API_KEY: "",
        CANDIDATE_LLM_BASE_URL: "http://127.0.0.1:" + port + "/v1",
        CANDIDATE_LLM_MODEL: "explicit-pop-model",
      },
    },
  );
  const explicitPopReport = await readFile(report, "utf8");
  assert.match(explicitPopReport, /追加候補数: 0/, "explicit Pop genre candidates are discarded");
  assert.match(explicitPopReport, /候補のジャンルがPop等の明示的な非ヘヴィ系/, "the report explains the scope rejection");
  assert.match(explicitPopReport, /artists=TEST POP ACT/, "scope rejection reports identify the proposed artist");
  assert.match(explicitPopReport, /source=Official band page/, "scope rejection reports identify the input source");
  assert.match(explicitPopReport, /model_source=TEST POP ACT official/, "scope rejection reports distinguish the model source label");

  const popRockInput = path.join(temp, "unknown-pop-rock-links.md");
  await writeFile(popRockInput, "#### Official artist page\n\n- TEST POP ROCK ACT Official Live\nhttp://127.0.0.1:" + port + "/explicit-pop-event\n");
  requestHistory.length = 0;
  await run(
    process.execPath,
    ["--experimental-strip-types", "--disable-warning=MODULE_TYPELESS_PACKAGE_JSON", "scripts/research-candidates.mjs", "--input=" + popRockInput, "--report=" + report, "--write"],
    {
      cwd: new URL("..", import.meta.url),
      env: {
        ...process.env,
        OPENAI_API_KEY: "",
        CANDIDATE_LLM_API_KEY: "",
        CANDIDATE_LLM_BASE_URL: "http://127.0.0.1:" + port + "/v1",
        CANDIDATE_LLM_MODEL: "explicit-pop-rock-model",
      },
    },
  );
  const popRockReport = await readFile(report, "utf8");
  assert.match(popRockReport, /追加候補数: 0/, "explicit pop-rock context rejects unknown-genre candidates");
  assert.match(popRockReport, /公式ページにポップ／インディー等の明示/, "the source's pop-rock wording is recorded as scope evidence");
  assert.match(popRockReport, /QA対象候補数: 0/, "pop-rock candidates do not consume reviewer calls");
  assert.deepEqual(requestHistory.map((item) => item.body.model), ["explicit-pop-rock-model"], "the independent reviewer is not called for explicit pop-rock");

  const baseballInput = path.join(temp, "baseball-event-links.md");
  await writeFile(baseballInput, "#### Ticket listing\n\n- 真中満 WINTER EVENT 2099\nhttp://127.0.0.1:" + port + "/baseball-event\n");
  requestHistory.length = 0;
  await run(
    process.execPath,
    ["--experimental-strip-types", "--disable-warning=MODULE_TYPELESS_PACKAGE_JSON", "scripts/research-candidates.mjs", "--input=" + baseballInput, "--report=" + report, "--write"],
    {
      cwd: new URL("..", import.meta.url),
      env: {
        ...process.env,
        OPENAI_API_KEY: "",
        CANDIDATE_LLM_API_KEY: "",
        CANDIDATE_LLM_BASE_URL: "http://127.0.0.1:" + port + "/v1",
        CANDIDATE_LLM_MODEL: "baseball-event-model",
      },
    },
  );
  const baseballReport = await readFile(report, "utf8");
  assert.match(baseballReport, /追加候補数: 0/, "explicit sports/entertainment appearances are rejected");
  assert.match(baseballReport, /スポーツ・芸能イベント/, "the report explains the evidence-based rejection");
  assert.match(baseballReport, /QA対象候補数: 0/, "clearly out-of-scope proposals do not consume reviewer calls");
  assert.deepEqual(requestHistory.map((item) => item.body.model), ["baseball-event-model"], "the independent reviewer is not called for deterministic rejects");

  const duplicateKitInput = path.join(temp, "undated-kit-duplicate-links.md");
  await writeFile(duplicateKitInput, "#### Official promoter\n\n- KEEP IT TRUE JAPAN 2027\nhttp://127.0.0.1:" + port + "/undated-kit-event\n");
  requestHistory.length = 0;
  await run(
    process.execPath,
    ["--experimental-strip-types", "--disable-warning=MODULE_TYPELESS_PACKAGE_JSON", "scripts/research-candidates.mjs", "--input=" + duplicateKitInput, "--report=" + report, "--write"],
    {
      cwd: new URL("..", import.meta.url),
      env: {
        ...process.env,
        OPENAI_API_KEY: "",
        CANDIDATE_LLM_API_KEY: "",
        CANDIDATE_LLM_BASE_URL: "http://127.0.0.1:" + port + "/v1",
        CANDIDATE_LLM_MODEL: "undated-kit-duplicate-model",
      },
    },
  );
  const duplicateKitReport = await readFile(report, "utf8");
  assert.match(duplicateKitReport, /追加候補数: 0/, "an undated entry for an already-listed festival is discarded");
  assert.match(duplicateKitReport, /QA対象候補数: 0/, "known duplicates do not consume reviewer calls");
  assert.deepEqual(requestHistory.map((item) => item.body.model), ["undated-kit-duplicate-model"], "known duplicates are removed before the independent reviewer");

  const memberAliasInput = path.join(temp, "member-alias-duplicate-links.md");
  await writeFile(memberAliasInput, "#### Artist official schedule\n\n- 鈴木研一 個人活動情報\nhttp://127.0.0.1:" + port + "/member-alias-duplicate-event\n");
  requestHistory.length = 0;
  await run(
    process.execPath,
    ["--experimental-strip-types", "--disable-warning=MODULE_TYPELESS_PACKAGE_JSON", "scripts/research-candidates.mjs", "--input=" + memberAliasInput, "--report=" + report, "--write"],
    {
      cwd: new URL("..", import.meta.url),
      env: {
        ...process.env,
        OPENAI_API_KEY: "",
        CANDIDATE_LLM_API_KEY: "",
        CANDIDATE_LLM_BASE_URL: "http://127.0.0.1:" + port + "/v1",
        CANDIDATE_LLM_MODEL: "member-alias-duplicate-model",
      },
    },
  );
  const memberAliasReport = await readFile(report, "utf8");
  assert.match(memberAliasReport, /追加候補数: 0/, "a band member's appearance at an already-listed date and venue is discarded");
  assert.match(memberAliasReport, /重複\/不正で除外: 1/, "the member-name duplicate is discarded before the QA stage");
  assert.match(memberAliasReport, /既知重複の例/, "duplicate reports include a small diagnostic sample");
  assert.match(memberAliasReport, /人間椅子/, "duplicate samples preserve the artist name");
  assert.match(memberAliasReport, /2026-12-20/, "duplicate samples preserve the event date");
  assert.match(memberAliasReport, /Artist official schedule/, "duplicate samples identify their source");
  assert.match(memberAliasReport, /QA対象候補数: 0/, "member-name duplicates do not consume reviewer calls");
  assert.deepEqual(requestHistory.map((item) => item.body.model), ["member-alias-duplicate-model"], "the independent reviewer is not called for a member-name duplicate");

  const ambiguousJapanInput = path.join(temp, "ambiguous-japan-links.md");
  await writeFile(ambiguousJapanInput, "#### Venue schedule\n\n- SEX MACHINEGUNS Live 2099\nhttp://127.0.0.1:" + port + "/ambiguous-japan-event\n");
  await run(
    process.execPath,
    ["--experimental-strip-types", "--disable-warning=MODULE_TYPELESS_PACKAGE_JSON", "scripts/research-candidates.mjs", "--input=" + ambiguousJapanInput, "--report=" + report, "--write"],
    {
      cwd: new URL("..", import.meta.url),
      env: {
        ...process.env,
        OPENAI_API_KEY: "",
        CANDIDATE_LLM_API_KEY: "",
        CANDIDATE_LLM_BASE_URL: "http://127.0.0.1:" + port + "/v1",
        CANDIDATE_LLM_MODEL: "ambiguous-japan-model",
      },
    },
  );
  const ambiguousJapanCandidates = await readFile(candidateFile, "utf8");
  const ambiguousJapanBlock = ambiguousJapanCandidates.match(/id: "sex-machineguns-2099-[^"]+"([\s\S]*?)\n    \},/)?.[1] ?? "";
  assert.match(ambiguousJapanBlock, /reviewStatus: "review_needed"/, "unclear domestic locations stay in the review queue");
  assert.match(ambiguousJapanBlock, /confidence: "low"/, "unclear or inferred prefectures are marked low confidence");
  assert.match(ambiguousJapanBlock, /Codex確認要（Open-weight QA）/, "Codex is asked to verify unclear domestic locations");
  assert.match(ambiguousJapanBlock, /根拠ページから日本国内の開催地・都道府県を明確に判断できない/, "the deterministic location warning is retained");
  assert.match(ambiguousJapanBlock, /fixture QA: genre evidence is missing/, "the independent QA reason is also shown");
  assert.match(ambiguousJapanBlock, /Open-weight生成メモ（未検証）: Official schedule\./, "the generator note is labeled as unverified");
  assert.doesNotMatch(ambiguousJapanBlock, /reviewStatus: "published"/, "Codex review candidates cannot be auto-adopted");
  await writeFile(candidateFile, candidatesBeforeTimeout);

  const knownVenueLocationInput = path.join(temp, "known-venue-location-links.md");
  await writeFile(knownVenueLocationInput, "#### Venue schedule\n\n- SEX MACHINEGUNS Live 2099\nhttp://127.0.0.1:" + port + "/ambiguous-japan-event\n");
  await run(
    process.execPath,
    ["--experimental-strip-types", "--disable-warning=MODULE_TYPELESS_PACKAGE_JSON", "scripts/research-candidates.mjs", "--input=" + knownVenueLocationInput, "--report=" + report, "--write"],
    {
      cwd: new URL("..", import.meta.url),
      env: {
        ...process.env,
        OPENAI_API_KEY: "",
        CANDIDATE_LLM_API_KEY: "",
        CANDIDATE_LLM_BASE_URL: "http://127.0.0.1:" + port + "/v1",
        CANDIDATE_LLM_MODEL: "known-venue-location-model",
      },
    },
  );
  const knownVenueLocationCandidates = await readFile(candidateFile, "utf8");
  const knownVenueLocationBlock = knownVenueLocationCandidates.match(/id: "sex-machineguns-2099-[^\"]+"([\s\S]*?)\n    \},/)?.[1] ?? "";
  assert.match(knownVenueLocationBlock, /reviewStatus: "review_needed"/, "verified venue keeps the event reviewable");
  assert.doesNotMatch(knownVenueLocationBlock, /根拠ページから日本国内の開催地・都道府県を明確に判断できない/, "a known venue confirms its prefecture despite the page using only its city name");
  await writeFile(candidateFile, candidatesBeforeTimeout);

  const knownInput = path.join(temp, "known-band-links.md");
  await writeFile(knownInput, `#### Official ticket page\n\n- SEX MACHINEGUNS HEAVY METAL COMMANDER 2099\nhttp://127.0.0.1:${port}/known-band-event\n`);
  for (const [fixtureModel, expectedStatus] of [["auto-adopt-model", "published"], ["mismatch-model", "review_needed"]]) {
    await run(
      process.execPath,
      ["--experimental-strip-types", "--disable-warning=MODULE_TYPELESS_PACKAGE_JSON", "scripts/research-candidates.mjs", "--input=" + knownInput, "--report=" + report, "--write"],
      {
        cwd: new URL("..", import.meta.url),
        env: {
          ...process.env,
          OPENAI_API_KEY: "",
          CANDIDATE_LLM_API_KEY: "",
          CANDIDATE_LLM_BASE_URL: "http://127.0.0.1:" + port + "/v1",
          CANDIDATE_LLM_MODEL: fixtureModel,
        },
      },
    );
    const writtenCandidates = await readFile(candidateFile, "utf8");
    const candidateBlock = writtenCandidates.match(/id: "sex-machineguns-2099-[^\"]+"([\s\S]*?)\n    \},/)?.[1] ?? "";
    assert.match(candidateBlock, new RegExp(`reviewStatus: "${expectedStatus}"`));
    if (fixtureModel === "mismatch-model") {
      assert.match(candidateBlock, /Codex確認要（Open-weight QA）/, "an unsupported prefecture is routed to Codex instead of auto-adopted");
    }
    const writtenEvents = await readFile(eventsFile, "utf8");
    if (expectedStatus === "published") {
      assert.match(writtenEvents, /id: "sex-machineguns-2099-[a-z0-9-]+"/);
      const publishedEventBlock = writtenEvents.match(/id: "sex-machineguns-2099-[^\"]+"([\s\S]*?)\n    \},/)?.[1] ?? "";
      assert.doesNotMatch(publishedEventBlock, /UNVERIFIED BAND|unverified\.example/);
      assert.match(publishedEventBlock, new RegExp(`ticketUrl: "http://127\\.0\\.0\\.1:${port}/known-band-event"`));
      assert.match(await readFile(report, "utf8"), /自動採用（既知の国内アーティスト・一次ソースで4項目確認）: 1/);
    } else {
      assert.equal(writtenEvents, eventsBeforeTests, "unsupported event locations must not enter published events");
      assert.match(await readFile(report, "utf8"), /人間確認待ち: 1/);
    }
    await writeFile(candidateFile, candidatesBeforeTimeout);
    await writeFile(eventsFile, eventsBeforeTests);
  }
  for (const [fixtureModel, eventPath, expectedReason] of [
    ["talk-event-model", "talk-event", /トーク・講演等のイベント/],
    ["reggae-model", "reggae-event", /(?:Pop等の明示的な非ヘヴィ系|候補アーティスト名の独立した一致がない)/],
  ]) {
    const input = path.join(temp, fixtureModel + "-links.md");
    await writeFile(input,
      "#### Official event page\n\n- test page\nhttp://127.0.0.1:" + port + "/" + eventPath + "\n",
    );
    await run(
      process.execPath,
      ["--experimental-strip-types", "--disable-warning=MODULE_TYPELESS_PACKAGE_JSON", "scripts/research-candidates.mjs", "--input=" + input, "--report=" + report],
      {
        cwd: new URL("..", import.meta.url),
        env: {
          ...process.env,
          OPENAI_API_KEY: "",
          CANDIDATE_LLM_API_KEY: "",
          CANDIDATE_LLM_BASE_URL: "http://127.0.0.1:" + port + "/v1",
          CANDIDATE_LLM_MODEL: fixtureModel,
        },
      },
    );
    const scopeReport = await readFile(report, "utf8");
    assert.match(scopeReport, /追加候補数: 0/, fixtureModel + " must be excluded");
    assert.match(scopeReport, expectedReason, fixtureModel + " rejection reason is reported");
  }

  console.log("Research candidate local LLM check passed.");
} finally {
  if (candidatesBeforeTimeout !== null) await writeFile(new URL("../src/data/candidate_events.ts", import.meta.url), candidatesBeforeTimeout);
  if (eventsBeforeTests !== null) await writeFile(new URL("../src/data/events.ts", import.meta.url), eventsBeforeTests);
  await new Promise((resolve) => server.close(resolve));
  await rm(temp, { recursive: true, force: true });
}
