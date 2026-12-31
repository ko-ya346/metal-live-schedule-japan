export type Ga4ReportRow = {
  name: string;
  value: number;
  dimension: string;
};

export type Ga4DashboardData = {
  startDate: string;
  endDate: string;
  activeUsers: number;
  sessions: number;
  pageViews: number;
  eventDetailViews: number;
  outboundClicks: number;
  ticketClicks: number | null;
  officialClicks: number | null;
  ticketCtr: number | null;
  channels: Ga4ReportRow[];
  topPages: Ga4ReportRow[];
  eventPages: Ga4ReportRow[];
  ticketProviders: Ga4ReportRow[];
  linkTypeAvailable: boolean;
  ticketProviderAvailable: boolean;
};

type Ga4ApiReport = {
  rows?: Array<{
    dimensionValues?: Array<{ value?: string }>;
    metricValues?: Array<{ value?: string }>;
  }>;
  metricHeaders?: Array<{ name?: string }>;
};

export type Ga4ReportData = {
  propertyId: string;
  startDate: string;
  endDate: string;
  summary: Ga4ApiReport;
  events: Ga4ApiReport;
  channels: Ga4ApiReport | null;
  topPages: Ga4ApiReport | null;
  eventPagesSummary: Ga4ApiReport;
  eventPages: Ga4ApiReport | null;
  outboundByLinkType: { data: Ga4ApiReport | null; error: string | null };
  ticketBreakdownReports: Array<{
    parameter: string;
    title: string;
    data: Ga4ApiReport | null;
    error: string | null;
  }>;
};

export function getGa4DashboardData(options: {
  startDate: string;
  endDate: string;
  includeDetails?: boolean;
}): Promise<Ga4ReportData>;

export function summarizeGa4DashboardData(data: Ga4ReportData): Ga4DashboardData;
