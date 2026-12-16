import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import {
  DashboardData,
  DashboardMetricsApiResponse
} from '../models/dashboard-metrics.model';

@Injectable({ providedIn: 'root' })
export class DashboardMetricsService {
  // HTTP client used to request dashboard data.
  private readonly http = inject(HttpClient);

  // Mocked REST endpoint; replace with the backend URL when available.
  private readonly endpoint = '/api/dashboard/metrics';

  getDashboardMetrics(): Observable<DashboardData> {
    return this.http
      .get<DashboardMetricsApiResponse>(this.endpoint)
      .pipe(map((response) => this.formatResponse(response)));
  }

  // Converts the API response into the display model consumed by the component.
  private formatResponse(response: DashboardMetricsApiResponse): DashboardData {
    return {
      metrics: [
        {
          label: 'Connectivity',
          value: response.connectedSystems.toLocaleString(),
          detail: 'Connected',
          tone: 'normal'
        },
        {
          label: 'Contract Expiration',
          value: response.contractsExpiringWithinMonth.toLocaleString(),
          detail: 'Within a Month',
          tone: 'normal'
        },
        {
          label: 'Collectors',
          value: response.collectorsWithIssues.toLocaleString(),
          detail: 'With Issues',
          tone: 'normal'
        },
        {
          label: 'Updates',
          value: response.availableUpdates.toLocaleString(),
          detail: 'Available',
          tone: 'normal'
        }
      ],
      devices: response.devices.map((device) => ({
        name: device.name,
        type: device.type,
        score: device.score
      })),
      selectedDevice: response.selectedDevice
    };
  }
}
