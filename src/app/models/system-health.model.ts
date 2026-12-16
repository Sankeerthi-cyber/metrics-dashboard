/** Raw category counts returned by the system health API. */
export interface SystemHealthApiResponse {
  poor: number;
  fair: number;
  good: number;
}

/** System health counts formatted for display, including their derived total. */
export interface SystemHealthSummary extends SystemHealthApiResponse {
  totalDevices: number;
}
