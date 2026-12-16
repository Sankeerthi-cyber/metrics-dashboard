import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  OnDestroy,
  OnInit
} from '@angular/core';
import { Subscription } from 'rxjs';
import { DashboardMetric } from './models/dashboard-metrics.model';
import {
  SystemHealthCategory,
  SystemHealthDevice,
  SystemHealthSummary
} from './models/system-health.model';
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

  // Category whose systems are currently displayed.
  activeHealthCategory: SystemHealthCategory = 'poor';

  // Systems returned for the selected health category.
  healthSystems: SystemHealthDevice[] = [];

  // Device name used to highlight the selected system row.
  selectedDevice = '';

  // Error text rendered when the metrics request fails.
  metricsError: string | null = null;

  // Health data stays null until the system health request completes.
  systemHealth: SystemHealthSummary | null = null;

  // Error text rendered when the system health request fails.
  systemHealthError: string | null = null;

  // Loading and error state for the selected category's systems.
  isLoadingHealthSystems = true;
  healthSystemsError: string | null = null;

  // Collects request subscriptions so they can be disposed on destroy.
  private readonly dataSubscriptions = new Subscription();
  private healthSystemsSubscription = Subscription.EMPTY;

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

    this.selectHealthCategory(this.activeHealthCategory);
  }

  selectHealthCategory(category: SystemHealthCategory): void {
    this.activeHealthCategory = category;
    this.healthSystemsSubscription.unsubscribe();
    this.healthSystems = [];
    this.selectedDevice = '';
    this.healthSystemsError = null;
    this.isLoadingHealthSystems = true;

    this.healthSystemsSubscription = this.systemHealthService
      .getSystemsByCategory(category)
      .subscribe({
        next: (systems) => {
          this.healthSystems = systems;
          this.selectedDevice = systems[0]?.name ?? '';
          this.isLoadingHealthSystems = false;
          this.changeDetectorRef.markForCheck();
        },
        error: (error: unknown) => {
          console.error(`Failed to load ${category} system health data.`, error);
          this.healthSystemsError = `Could not load ${category} systems.`;
          this.isLoadingHealthSystems = false;
          this.changeDetectorRef.markForCheck();
        }
      });
  }

  ngOnDestroy(): void {
    this.dataSubscriptions.unsubscribe();
    this.healthSystemsSubscription.unsubscribe();
  }
}
