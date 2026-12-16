import {
  HttpInterceptorFn,
  HttpResponse
} from '@angular/common/http';
import { of } from 'rxjs';
import {
  DASHBOARD_METRICS_MOCK_DATA,
  SYSTEM_HEALTH_MOCK_DATA
} from '../dashboard-metrics.mock-data';

// API path handled by the local mock response.
const DASHBOARD_METRICS_ENDPOINT = '/api/dashboard/metrics';
const SYSTEM_HEALTH_ENDPOINT = '/api/system-health';

// Returns mock data for dashboard endpoints; all other requests continue normally.
export const mockApiInterceptor: HttpInterceptorFn = (request, next) => {
  if (request.method === 'GET' && request.url === DASHBOARD_METRICS_ENDPOINT) {
    return of(
      new HttpResponse({
        status: 200,
        body: DASHBOARD_METRICS_MOCK_DATA
      })
    );
  }

  if (request.method === 'GET' && request.url === SYSTEM_HEALTH_ENDPOINT) {
    return of(
      new HttpResponse({
        status: 200,
        body: SYSTEM_HEALTH_MOCK_DATA
      })
    );
  }

  return next(request);
};
