import { DashboardMetricsApiResponse } from '../app/models/dashboard-metrics.model';
import {
  SystemHealthApiResponse,
  SystemHealthCategory,
  SystemHealthDevice
} from '../app/models/system-health.model';

// Sample API response returned by the mock metrics interceptor.
export const DASHBOARD_METRICS_MOCK_DATA: DashboardMetricsApiResponse = {
  connectedSystems: 35,
  contractsExpiringWithinMonth: 27,
  collectorsWithIssues: 5,
  availableUpdates: 3
};

// Category counts sum to 35; the service derives the displayed total from them.
export const SYSTEM_HEALTH_MOCK_DATA: SystemHealthApiResponse = {
  poor: 14,
  fair: 4,
  good: 17
};

// Sample system rows returned by the selected category endpoint.
export const SYSTEM_HEALTH_SYSTEMS_MOCK_DATA: Record<
  SystemHealthCategory,
  SystemHealthDevice[]
> = {
  poor: [
    {
      name: 'Test_Dev',
      type: 'UnityVSA | FCNCH0927C32F2 | Storage System',
      score: 60
    },
    {
      name: 'Backup-Archive',
      type: 'Unity XT 480 | Storage System',
      score: 55
    },
    {
      name: 'West-Coast-01',
      type: 'PowerStore 500T | Storage System',
      score: 58
    },
    {
      name: 'Production-DB',
      type: 'Unity XT 680 | Storage System',
      score: 62
    }
  ],
  fair: [
    {
      name: 'Block-Boston',
      type: 'Block Storage Services | Storage System',
      score: 75
    },
    {
      name: 'Dev-Cluster',
      type: 'PowerStore 3200T | Storage System',
      score: 78
    }
  ],
  good: [
    {
      name: 'Account Management',
      type: 'ME5021 | CIOAPU | Storage System',
      score: 90
    },
    {
      name: 'Primary-DC',
      type: 'PowerStore 9200T | Storage System',
      score: 88
    },
    {
      name: 'Analytics-01',
      type: 'PowerStore 500T | Storage System',
      score: 95
    }
  ]
};
