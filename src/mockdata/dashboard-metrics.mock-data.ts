import { DashboardMetricsApiResponse } from '../app/models/dashboard-metrics.model';
import { SystemHealthApiResponse } from '../app/models/system-health.model';

// Sample API response returned by the mock metrics interceptor.
export const DASHBOARD_METRICS_MOCK_DATA: DashboardMetricsApiResponse = {
  connectedSystems: 35,
  contractsExpiringWithinMonth: 27,
  collectorsWithIssues: 5,
  availableUpdates: 3,
  devices: [
    {
      name: 'Test_Dev',
      type: 'UnityVSA | FCNCH0927C32F2 | Storage System',
      score: 60
    },
    {
      name: 'Block-Boston',
      type: 'Block Storage Services | Storage System',
      score: 75
    },
    {
      name: 'Account Management',
      type: 'ME5021 | CIOAPU | Storage System',
      score: 90
    }
  ],
  selectedDevice: 'Test_Dev'
};

// Category counts sum to 35; the service derives the displayed total from them.
export const SYSTEM_HEALTH_MOCK_DATA: SystemHealthApiResponse = {
  poor: 14,
  fair: 4,
  good: 17
};
