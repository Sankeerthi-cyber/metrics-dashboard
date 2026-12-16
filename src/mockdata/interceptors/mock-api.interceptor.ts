import {
  HttpErrorResponse,
  HttpInterceptorFn,
  HttpResponse
} from '@angular/common/http';
import { of, throwError } from 'rxjs';
import { SystemHealthCategory } from '../../app/models/system-health.model';
import {
  DASHBOARD_METRICS_MOCK_DATA,
  SYSTEM_HEALTH_MOCK_DATA,
  SYSTEM_HEALTH_SYSTEMS_MOCK_DATA
} from '../dashboard-metrics.mock-data';

// API path handled by the local mock response.
const DASHBOARD_METRICS_ENDPOINT = '/api/dashboard/metrics';
const SYSTEM_HEALTH_ENDPOINT = '/api/system-health';
const SYSTEM_HEALTH_SYSTEMS_ENDPOINT = `${SYSTEM_HEALTH_ENDPOINT}/systems`;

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

  if (request.method === 'GET' && request.url === SYSTEM_HEALTH_SYSTEMS_ENDPOINT) {
    const category = request.params.get('category');

    if (!isSystemHealthCategory(category)) {
      return throwError(
        () =>
          new HttpErrorResponse({
            status: 400,
            statusText: 'A valid system health category is required.'
          })
      );
    }

    return of(
      new HttpResponse({
        status: 200,
        body: SYSTEM_HEALTH_SYSTEMS_MOCK_DATA[category]
      })
    );
  }

  return next(request);
};

function isSystemHealthCategory(value: string | null): value is SystemHealthCategory {
  return value === 'poor' || value === 'fair' || value === 'good';
}
