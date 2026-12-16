/** Raw response shape returned by the dashboard metrics API. */
export interface DashboardMetricsApiResponse {
  connectedSystems: number;
  contractsExpiringWithinMonth: number;
  collectorsWithIssues: number;
  availableUpdates: number;
}

/** Display-ready metric values used by the summary cards. */
export interface DashboardMetric {
  label: string;
  value: string;
  detail: string;
  tone: 'normal' | 'danger';
}

/** Formatted dashboard data passed from the service to the component. */
export interface DashboardData {
  metrics: DashboardMetric[];
}
