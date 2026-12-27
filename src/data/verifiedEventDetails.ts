import type { Event } from "./events";

type VerifiedEventDetails = Pick<Event, "date" | "prefecture" | "venue"> & {
  doorsAt?: string;
  startsAt?: string;
  locality?: string;
  streetAddress?: string;
  scheduleSourceUrl?: string;
  addressSourceUrl?: string;
};

// Supplement individually checked public events. Match the current schedule and
// venue so a subsequent correction cannot carry over outdated details.
const detailsByEventId: Partial<Record<string, VerifiedEventDetails>> = {
  "dir-en-grey-2027-04-21-ichikawa": {
    date: "2027-04-21",
    prefecture: "千葉県",
    venue: "市川市文化会館",
    doorsAt: "17:45",
    startsAt: "18:30",
    scheduleSourceUrl: "https://e.tickettown.site/tickets/dir_en_grey_30th_2027_scream_of_the_damned",
  },
  "dir-en-grey-2027-04-22-ichikawa": {
    date: "2027-04-22",
    prefecture: "千葉県",
    venue: "市川市文化会館",
    doorsAt: "17:45",
    startsAt: "18:30",
    scheduleSourceUrl: "https://e.tickettown.site/tickets/dir_en_grey_30th_2027_scream_of_the_damned",
  },
  "dir-en-grey-2027-04-24-omiya": {
    date: "2027-04-24",
    prefecture: "埼玉県",
    venue: "大宮ソニックシティ・大ホール",
    doorsAt: "16:45",
    startsAt: "17:30",
    scheduleSourceUrl: "https://e.tickettown.site/tickets/dir_en_grey_30th_2027_scream_of_the_damned",
  },
  "dir-en-grey-2027-05-08-yamanashi": {
    date: "2027-05-08",
    prefecture: "山梨県",
    venue: "YCC県民文化ホール",
    doorsAt: "16:45",
    startsAt: "17:30",
    scheduleSourceUrl: "https://e.tickettown.site/tickets/dir_en_grey_30th_2027_scream_of_the_damned",
  },
  "dir-en-grey-2027-05-12-osaka": {
    date: "2027-05-12",
    prefecture: "大阪府",
    venue: "フェスティバルホール",
    doorsAt: "17:45",
    startsAt: "18:30",
    scheduleSourceUrl: "https://e.tickettown.site/tickets/dir_en_grey_30th_2027_scream_of_the_damned",
  },
  "dir-en-grey-2027-05-13-osaka": {
    date: "2027-05-13",
    prefecture: "大阪府",
    venue: "フェスティバルホール",
    doorsAt: "17:45",
    startsAt: "18:30",
    scheduleSourceUrl: "https://e.tickettown.site/tickets/dir_en_grey_30th_2027_scream_of_the_damned",
  },
  "dir-en-grey-2027-05-15-kochi": {
    date: "2027-05-15",
    prefecture: "高知県",
    venue: "新来島高知重工ホール・オレンジホール",
    doorsAt: "16:45",
    startsAt: "17:30",
    scheduleSourceUrl: "https://e.tickettown.site/tickets/dir_en_grey_30th_2027_scream_of_the_damned",
  },
  "dir-en-grey-2027-05-21-hiroshima": {
    date: "2027-05-21",
    prefecture: "広島県",
    venue: "広島JMSアステールプラザ・大ホール",
    doorsAt: "17:45",
    startsAt: "18:30",
    scheduleSourceUrl: "https://e.tickettown.site/tickets/dir_en_grey_30th_2027_scream_of_the_damned",
  },
  "dir-en-grey-2027-05-23-fukuoka": {
    date: "2027-05-23",
    prefecture: "福岡県",
    venue: "福岡市民ホール・大ホール",
    doorsAt: "16:45",
    startsAt: "17:30",
    scheduleSourceUrl: "https://e.tickettown.site/tickets/dir_en_grey_30th_2027_scream_of_the_damned",
  },
  "dir-en-grey-2027-05-28-tokyo": {
    date: "2027-05-28",
    prefecture: "東京都",
    venue: "SGC HALL ARIAKE",
    doorsAt: "17:45",
    startsAt: "18:30",
    scheduleSourceUrl: "https://e.tickettown.site/tickets/dir_en_grey_30th_2027_scream_of_the_damned",
  },
  "dir-en-grey-2027-05-30-gifu": {
    date: "2027-05-30",
    prefecture: "岐阜県",
    venue: "長良川国際会議場・メインホール",
    doorsAt: "16:45",
    startsAt: "17:30",
    scheduleSourceUrl: "https://e.tickettown.site/tickets/dir_en_grey_30th_2027_scream_of_the_damned",
  },
  "dir-en-grey-2027-06-03-nagano": {
    date: "2027-06-03",
    prefecture: "長野県",
    venue: "長野市芸術館・メインホール",
    doorsAt: "17:45",
    startsAt: "18:30",
    scheduleSourceUrl: "https://e.tickettown.site/tickets/dir_en_grey_30th_2027_scream_of_the_damned",
  },
  "dir-en-grey-2027-06-09-shizuoka": {
    date: "2027-06-09",
    prefecture: "静岡県",
    venue: "富士市文化会館ロゼシアター・大ホール",
    doorsAt: "17:45",
    startsAt: "18:30",
    scheduleSourceUrl: "https://e.tickettown.site/tickets/dir_en_grey_30th_2027_scream_of_the_damned",
  },
  "dir-en-grey-2027-06-11-hirakata": {
    date: "2027-06-11",
    prefecture: "大阪府",
    venue: "枚方市総合文化芸術センター・関西医大 大ホール",
    doorsAt: "16:45",
    startsAt: "17:30",
    scheduleSourceUrl: "https://e.tickettown.site/tickets/dir_en_grey_30th_2027_scream_of_the_damned",
  },
  "dir-en-grey-2027-06-14-aichi": {
    date: "2027-06-14",
    prefecture: "愛知県",
    venue: "Niterra日本特殊陶業市民会館・フォレストホール",
    doorsAt: "17:45",
    startsAt: "18:30",
    scheduleSourceUrl: "https://e.tickettown.site/tickets/dir_en_grey_30th_2027_scream_of_the_damned",
  },
  "dir-en-grey-2027-06-18-sapporo": {
    date: "2027-06-18",
    prefecture: "北海道",
    venue: "カナモトホール・札幌市民ホール",
    doorsAt: "17:45",
    startsAt: "18:30",
    scheduleSourceUrl: "https://e.tickettown.site/tickets/dir_en_grey_30th_2027_scream_of_the_damned",
  },
  "dir-en-grey-2027-06-20-26893fdd-7de70b47": {
    date: "2027-06-20",
    prefecture: "青森県",
    venue: "リンクモア平安閣市民ホール(青森市民ホール)",
    doorsAt: "16:45",
    startsAt: "17:30",
    scheduleSourceUrl: "https://e.tickettown.site/tickets/dir_en_grey_30th_2027_scream_of_the_damned",
  },
  "dir-en-grey-2027-06-25-26893fdd-5fe544f2": {
    date: "2027-06-25",
    prefecture: "宮城県",
    venue: "仙台銀行ホール イズミティ21 大ホール",
    doorsAt: "17:45",
    startsAt: "18:30",
    scheduleSourceUrl: "https://e.tickettown.site/tickets/dir_en_grey_30th_2027_scream_of_the_damned",
  },
  "dir-en-grey-2027-06-26-yuki": {
    date: "2027-06-26",
    prefecture: "茨城県",
    venue: "結城市民文化センターアクロス・大ホール",
    doorsAt: "16:45",
    startsAt: "17:30",
    scheduleSourceUrl: "https://e.tickettown.site/tickets/dir_en_grey_30th_2027_scream_of_the_damned",
  },
  "dir-en-grey-2027-07-03-naha": {
    date: "2027-07-03",
    prefecture: "沖縄県",
    venue: "那覇文化芸術劇場なはーと・大劇場",
    doorsAt: "16:45",
    startsAt: "17:30",
    scheduleSourceUrl: "https://e.tickettown.site/tickets/dir_en_grey_30th_2027_scream_of_the_damned",
  },
  "dir-en-grey-2027-07-04-naha": {
    date: "2027-07-04",
    prefecture: "沖縄県",
    venue: "那覇文化芸術劇場なはーと・大劇場",
    doorsAt: "16:45",
    startsAt: "17:30",
    scheduleSourceUrl: "https://e.tickettown.site/tickets/dir_en_grey_30th_2027_scream_of_the_damned",
  },
  "disturbed-the-sickness-2027-yokohama": {
    date: "2027-05-19",
    prefecture: "神奈川県",
    venue: "ぴあアリーナMM",
    doorsAt: "18:00",
    startsAt: "19:00",
    locality: "横浜市西区",
    streetAddress: "みなとみらい3-2-2",
    scheduleSourceUrl: "https://pia-arena-mm.jp/event/7401.html",
    addressSourceUrl: "https://pia-arena-mm.jp/access/index.html?s=06",
  },
};

export function getVerifiedEventDetails(event: Event) {
  const details = detailsByEventId[event.id];
  if (
    details?.date === event.date &&
    details.prefecture === event.prefecture &&
    details.venue === event.venue &&
    event.status === "scheduled"
  ) {
    return details;
  }

  return undefined;
}
