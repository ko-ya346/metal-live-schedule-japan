import type { Metadata } from "next";
import Link from "next/link";
import {
  getGa4DashboardData,
  summarizeGa4DashboardData,
  type Ga4DashboardData,
  type Ga4ReportRow,
} from "../../../../scripts/ga4-report.mjs";
import adminStyles from "../../admin.module.css";
import pageStyles from "../../page.module.css";
import styles from "./dashboard.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "GA4ダッシュボード | Metal Live Schedule",
  description: "サイト利用とチケット送客の状況を確認する管理用ダッシュボードです。",
  robots: { index: false, follow: false },
};

type DashboardPageProps = {
  searchParams?: Promise<{ period?: string }>;
};

function getDateRange(days: number, endDate = new Date()) {
  const end = new Date(endDate);
  end.setUTCHours(0, 0, 0, 0);
  end.setUTCDate(end.getUTCDate() - 1);

  const start = new Date(end);
  start.setUTCDate(start.getUTCDate() - days + 1);

  return {
    startDate: start.toISOString().slice(0, 10),
    endDate: end.toISOString().slice(0, 10),
  };
}

function getPreviousRange(startDate: string, days: number) {
  const end = new Date(`${startDate}T00:00:00.000Z`);
  end.setUTCDate(end.getUTCDate() - 1);
  const start = new Date(end);
  start.setUTCDate(start.getUTCDate() - days + 1);

  return {
    startDate: start.toISOString().slice(0, 10),
    endDate: end.toISOString().slice(0, 10),
  };
}

function formatNumber(value: number | null) {
  return value == null ? "未取得" : Math.round(value).toLocaleString("ja-JP");
}

function getChangeLabel(current: number | null, previous: number | null) {
  if (current == null || previous == null) return "比較データなし";
  if (previous === 0) return current === 0 ? "前期間と同じ" : "前期間は0";

  const change = ((current - previous) / previous) * 100;
  const rounded = Math.round(change);
  return `前期間比 ${rounded > 0 ? "+" : ""}${rounded}%`;
}

function MetricCard({
  label,
  current,
  previous,
  suffix,
  percent = false,
}: {
  label: string;
  current: number | null;
  previous: number | null;
  suffix?: string;
  percent?: boolean;
}) {
  return (
    <article className={styles.metricCard}>
      <h2 className={styles.metricLabel}>{label}</h2>
      <strong className={styles.metricValue}>
        {current == null
          ? "未取得"
          : percent
            ? `${(current * 100).toFixed(1)}%`
            : `${formatNumber(current)}${suffix ?? ""}`}
      </strong>
      <span className={styles.metricChange}>{getChangeLabel(current, previous)}</span>
    </article>
  );
}

function RankingPanel({
  title,
  rows,
  valueLabel,
}: {
  title: string;
  rows: Ga4ReportRow[];
  valueLabel: string;
}) {
  return (
    <section className={styles.panel}>
      <h2>{title}</h2>
      {rows.length === 0 ? (
        <p className={styles.empty}>表示できるデータがありません。</p>
      ) : (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">項目</th>
                <th scope="col">{valueLabel}</th>
              </tr>
            </thead>
            <tbody>
              {rows.slice(0, 10).map((row) => (
                <tr key={`${row.dimension}-${row.name}`}>
                  <td>{row.name}</td>
                  <td>{formatNumber(row.value)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

function createMetricCards(current: Ga4DashboardData, previous: Ga4DashboardData) {
  return [
    { label: "アクティブユーザー", current: current.activeUsers, previous: previous.activeUsers },
    { label: "セッション", current: current.sessions, previous: previous.sessions },
    { label: "ページ表示", current: current.pageViews, previous: previous.pageViews },
    { label: "イベント詳細表示", current: current.eventDetailViews, previous: previous.eventDetailViews },
    { label: "チケットクリック", current: current.ticketClicks, previous: previous.ticketClicks },
    { label: "公式リンククリック", current: current.officialClicks, previous: previous.officialClicks },
    { label: "Ticket CTR", current: current.ticketCtr, previous: previous.ticketCtr, percent: true },
  ];
}

export default async function AdminAnalyticsPage({ searchParams }: DashboardPageProps) {
  const resolvedSearchParams = await searchParams;
  const requestedPeriod = Number(resolvedSearchParams?.period ?? "30");
  const period = [7, 30, 90].includes(requestedPeriod) ? requestedPeriod : 30;
  const currentRange = getDateRange(period);
  const previousRange = getPreviousRange(currentRange.startDate, period);
  let current: Ga4DashboardData | null = null;
  let previous: Ga4DashboardData | null = null;
  let errorMessage: string | null = null;

  try {
    const [currentReports, previousReports] = await Promise.all([
      getGa4DashboardData({ ...currentRange }),
      getGa4DashboardData({ ...previousRange, includeDetails: false }),
    ]);
    current = summarizeGa4DashboardData(currentReports);
    previous = summarizeGa4DashboardData(previousReports);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("GA4 dashboard request failed", message);
    errorMessage = /missing/i.test(message)
      ? "GA4_PROPERTY_ID または GA4サービスアカウントの環境変数が未設定です。"
      : "GA4から取得できませんでした。プロパティID、サービスアカウントの閲覧権限、API設定を確認してください。";
  }

  const dateLabel = `${currentRange.startDate} 〜 ${currentRange.endDate}`;
  const metricCards = current && previous ? createMetricCards(current, previous) : [];

  return (
    <main className={pageStyles.page}>
      <header className={pageStyles.header}>
        <p className={pageStyles.kicker}>Admin / Analytics</p>
        <h1>GA4ダッシュボード</h1>
        <p className={pageStyles.summary}>サイト利用状況とチケット送客を確認します。</p>
      </header>

      <section className={adminStyles.adminCopyQueue}>
        <div className={adminStyles.adminLinkRow}>
          <Link className={adminStyles.adminStatusButton} href="/admin/candidates">
            候補確認へ
          </Link>
          <Link className={adminStyles.adminStatusButton} href="/">
            公開ページへ
          </Link>
        </div>
      </section>

      <div className={styles.dashboard}>
        <section className={styles.toolbar} aria-label="表示期間">
          <nav className={styles.periods} aria-label="集計期間">
            {[7, 30, 90].map((days) => (
              <Link
                aria-current={period === days ? "page" : undefined}
                className={`${styles.periodLink} ${period === days ? styles.activePeriod : ""}`}
                href={`/admin/analytics?period=${days}`}
                key={days}
              >
                直近{days}日
              </Link>
            ))}
          </nav>
          <p className={styles.periodNote}>対象期間: {dateLabel}（前期間と比較）</p>
        </section>

        {errorMessage ? (
          <section className={styles.notice} role="status">
            <p>{errorMessage}</p>
          </section>
        ) : current && previous ? (
          <>
            {!current.linkTypeAvailable && (
              <section className={styles.notice}>
                <p>
                  チケット・公式リンクの内訳を取得できません。GA4でカスタムディメンション link_type が登録されているか確認してください。
                </p>
              </section>
            )}
            <section className={styles.metrics} aria-label="主要指標">
              {metricCards.map((metric) => (
                <MetricCard {...metric} key={metric.label} />
              ))}
            </section>
            <section className={styles.panelGrid} aria-label="内訳">
              <RankingPanel title="流入チャネル" rows={current.channels} valueLabel="セッション" />
              <RankingPanel title="上位ページ" rows={current.topPages} valueLabel="表示回数" />
              <RankingPanel title="イベント詳細ページ" rows={current.eventPages} valueLabel="表示回数" />
              {current.ticketProviderAvailable ? (
                <RankingPanel title="チケット販売元別クリック" rows={current.ticketProviders} valueLabel="クリック" />
              ) : (
                <section className={styles.panel}>
                  <h2>チケット販売元別クリック</h2>
                  <p className={styles.empty}>GA4のカスタムディメンション設定後に表示します。</p>
                </section>
              )}
            </section>
          </>
        ) : null}
      </div>
    </main>
  );
}
