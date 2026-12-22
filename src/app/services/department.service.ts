
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
  DepartmentRequest,
  DepartmentResponse
} from '../models/department-api.model';

@Injectable({
  providedIn: 'root'
})
export class DepartmentService {

  private http = inject(HttpClient);

  private readonly apiUrl = 'http://localhost:8080/api/departments';

  // Get all departments
  getAllDepartments(): Observable<DepartmentResponse[]> {

    return this.http.get<DepartmentResponse[]>(
      this.apiUrl
    );
  }

  // Get department by ID
  getDepartmentById(id: number): Observable<DepartmentResponse> {

    return this.http.get<DepartmentResponse>(
      `${this.apiUrl}/${id}`
    );
  }

  // Create department
  createDepartment(
    department: DepartmentRequest
  ): Observable<DepartmentResponse> {

    return this.http.post<DepartmentResponse>(
      this.apiUrl,
      department
    );
  }

  // Update department
  updateDepartment(
    id: number,
    department: DepartmentRequest
  ): Observable<DepartmentResponse> {

    return this.http.put<DepartmentResponse>(
      `${this.apiUrl}/${id}`,
      department
    );
  }

  // Delete department
  deleteDepartment(id: number): Observable<void> {

    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    );
  }
}
