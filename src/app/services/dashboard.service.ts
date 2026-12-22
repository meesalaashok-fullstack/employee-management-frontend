import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { ActivityLog, DashboardSummary } from '../models/dashboard-api.model';
import { DepartmentEmployeeCount } from '../models/dashboard-api.model';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  private http = inject(HttpClient);

  private readonly apiUrl = 'http://localhost:8080/api/dashboard';

  getDashboardSummary(): Observable<DashboardSummary> {
    return this.http.get<DashboardSummary>(`${this.apiUrl}/summary`);
  }

  getDepartmentEmployeeCounts(): Observable<DepartmentEmployeeCount[]> {
    return this.http.get<DepartmentEmployeeCount[]>(`${this.apiUrl}/department-employee-counts`);
  }
  getRecentActivities(): Observable<ActivityLog[]> {
    return this.http.get<ActivityLog[]>(`${this.apiUrl}/recent-activities`);
  }
}
