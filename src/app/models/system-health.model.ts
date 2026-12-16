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

export type SystemHealthCategory = 'poor' | 'fair' | 'good';

/** Device details shown when a health category is selected. */
export interface SystemHealthDevice {
  name: string;
  type: string;
  score: number;
}
