/** Raw response shape returned by the dashboard metrics API. */
export interface DashboardMetricsApiResponse {
  connectedSystems: number;
  contractsExpiringWithinMonth: number;
  collectorsWithIssues: number;
  availableUpdates: number;
  devices: DashboardDevice[];
  selectedDevice: string;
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
  devices: DashboardDevice[];
  selectedDevice: string;
}

/** Device details displayed in the system health panel. */
export interface DashboardDevice {
  name: string;
  type: string;
  score: number;
}
