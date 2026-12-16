import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  OnDestroy,
  OnInit
} from '@angular/core';
import { Subscription } from 'rxjs';
import { DashboardDevice, DashboardMetric } from './models/dashboard-metrics.model';
import { SystemHealthSummary } from './models/system-health.model';
import { DashboardMetricsService } from './services/dashboard-metrics.service';
import { SystemHealthService } from './services/system-health.service';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent implements OnInit, OnDestroy {
  //Navigation labels shown in the sidebar.
  readonly navigation = [
    'Home',
    'Monitor',
    'Manage',
    'Optimize',
    'Reports',
    'Cybersecurity',
    'Lifecycle',
    'Admin'
  ];

  // Maps each navigation label to its displayed icon.
  readonly itemIcons: Record<string, string> = {
    Home: '⌂',
    Monitor: '▧',
    Manage: '▤',
    Optimize: '◌',
    Reports: '▣',
    Cybersecurity: '◉',
    Lifecycle: '⟳',
    Admin: '⚙'
  };
  
  //Metrics supplied by the dashboard service.
  metrics: DashboardMetric[] = [];

  // Devices displayed in the system health panel.
  devices: DashboardDevice[] = [];

  // Device name used to highlight the selected row.
  selectedDevice = '';

  // Error text rendered when the metrics request fails.
  metricsError: string | null = null;

  // Health data stays null until the system health request completes.
  systemHealth: SystemHealthSummary | null = null;

  // Error text rendered when the system health request fails.
  systemHealthError: string | null = null;

  // Collects request subscriptions so they can be disposed on destroy.
  private readonly dataSubscriptions = new Subscription();

  constructor(
    private readonly dashboardMetricsService: DashboardMetricsService,
    private readonly systemHealthService: SystemHealthService,
    private readonly changeDetectorRef: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.dataSubscriptions.add(
      this.dashboardMetricsService.getDashboardMetrics().subscribe({
        next: (dashboard) => {
          this.metrics = dashboard.metrics;
          this.devices = dashboard.devices;
          this.selectedDevice = dashboard.selectedDevice;
          this.metricsError = null;
          this.changeDetectorRef.markForCheck();
        },
        error: (error: unknown) => {
          console.error('Failed to load dashboard metrics.', error);
          this.metricsError = 'Dashboard metrics could not be loaded.';
          this.changeDetectorRef.markForCheck();
        }
      })
    );

    this.dataSubscriptions.add(
      this.systemHealthService.getSystemHealth().subscribe({
        next: (systemHealth) => {
          this.systemHealth = systemHealth;
          this.systemHealthError = null;
          this.changeDetectorRef.markForCheck();
        },
        error: (error: unknown) => {
          console.error('Failed to load system health data.', error);
          this.systemHealthError = 'System health data could not be loaded.';
          this.changeDetectorRef.markForCheck();
        }
      })
    );
  }

  ngOnDestroy(): void {
    this.dataSubscriptions.unsubscribe();
  }
}
