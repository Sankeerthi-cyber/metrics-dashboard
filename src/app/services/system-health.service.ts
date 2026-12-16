import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import {
  SystemHealthCategory,
  SystemHealthApiResponse,
  SystemHealthDevice,
  SystemHealthSummary
} from '../models/system-health.model';

@Injectable({ providedIn: 'root' })
export class SystemHealthService {
  // HTTP client used to request system health data.
  private readonly http = inject(HttpClient);

  // REST endpoint served by the local mock interceptor.
  private readonly endpoint = '/api/system-health';

  getSystemHealth(): Observable<SystemHealthSummary> {
    return this.http
      .get<SystemHealthApiResponse>(this.endpoint)
      .pipe(
        map((response) => ({
          ...response,
          totalDevices: response.poor + response.fair + response.good
        }))
      );
  }

  getSystemsByCategory(category: SystemHealthCategory): Observable<SystemHealthDevice[]> {
    return this.http.get<SystemHealthDevice[]>(`${this.endpoint}/systems`, {
      params: { category }
    });
  }
}
