import { Component, OnInit, inject, signal } from '@angular/core';

import { DashboardService } from '../services/dashboard.service';
import { ActivityLog, DashboardSummary, DepartmentEmployeeCount } from '../models/dashboard-api.model';
import { DatePipe } from '@angular/common';

interface DashboardStat {
  title: string;
  value: number;
  description: string;
}

@Component({
  selector: 'app-dashboard',
  imports: [DatePipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  private dashboardService = inject(DashboardService);

  dashboardStats = signal<DashboardStat[]>([]);

  loading = signal(false);
  errorMessage = signal('');

  departmentCounts = signal<DepartmentEmployeeCount[]>([]);
  departmentAnalyticsLoading = signal(false);
  departmentAnalyticsError = signal('');

  recentActivities = signal<ActivityLog[]>([]);
  activitiesLoading = signal(false);
  activitiesError = signal('');

  ngOnInit(): void {
    this.loadDashboardSummary();
    this.loadDepartmentAnalytics();
    this.loadRecentActivities();
  }

  // Load Dashboard Summary from Backend
  loadDashboardSummary(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.dashboardService.getDashboardSummary().subscribe({
      next: (response: DashboardSummary) => {
        this.dashboardStats.set([
          {
            title: 'Total Employees',
            value: response.totalEmployees,
            description: 'Employees registered',
          },
          {
            title: 'Active Employees',
            value: response.activeEmployees,
            description: 'Currently working',
          },
          {
            title: 'Inactive Employees',
            value: response.inactiveEmployees,
            description: 'Currently inactive',
          },
          {
            title: 'On Leave Employees',
            value: response.onLeaveEmployees,
            description: 'Currently on leave',
          },
          {
            title: 'Total Departments',
            value: response.totalDepartments,
            description: 'Departments available',
          },
        ]);

        this.loading.set(false);
      },

      error: (error) => {
        console.error('Dashboard API Error:', error);

        this.errorMessage.set('Unable to load dashboard statistics.');

        this.loading.set(false);
      },
    });
  }

  loadDepartmentAnalytics(): void {
    this.departmentAnalyticsLoading.set(true);
    this.departmentAnalyticsError.set('');

    this.dashboardService.getDepartmentEmployeeCounts().subscribe({
      next: (data) => {
        this.departmentCounts.set(data);
        this.departmentAnalyticsLoading.set(false);
      },
      error: () => {
        this.departmentAnalyticsError.set('Failed to load department analytics.');
        this.departmentAnalyticsLoading.set(false);
      },
    });
  }

  loadRecentActivities(): void {
  this.activitiesLoading.set(true);
  this.activitiesError.set('');

  this.dashboardService.getRecentActivities().subscribe({
    next: (data) => {
      this.recentActivities.set(data);
      this.activitiesLoading.set(false);
    },
    error: () => {
      this.activitiesError.set('Failed to load recent activities.');
      this.activitiesLoading.set(false);
    }
  });
}
}
