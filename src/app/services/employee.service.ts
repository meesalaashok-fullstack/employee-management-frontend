
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
  EmployeeRequest,
  EmployeeResponse,
  PageResponse
} from '../models/employee-api.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private http = inject(HttpClient);

  private readonly apiUrl = 'http://localhost:8080/api/employees';

  // Get all employees with pagination
  getAllEmployees(
    page: number = 0,
    size: number = 10
  ): Observable<PageResponse<EmployeeResponse>> {

    const params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('sort', 'id,asc');

    return this.http.get<PageResponse<EmployeeResponse>>(
      this.apiUrl,
      { params }
    );
  }

  // Get employee by ID
  getEmployeeById(id: number): Observable<EmployeeResponse> {

    return this.http.get<EmployeeResponse>(
      `${this.apiUrl}/${id}`
    );
  }

  // Create employee
  createEmployee(
    employee: EmployeeRequest
  ): Observable<EmployeeResponse> {

    return this.http.post<EmployeeResponse>(
      this.apiUrl,
      employee
    );
  }

  // Update employee
  updateEmployee(
    id: number,
    employee: EmployeeRequest
  ): Observable<EmployeeResponse> {

    return this.http.put<EmployeeResponse>(
      `${this.apiUrl}/${id}`,
      employee
    );
  }

  // Delete employee
  deleteEmployee(id: number): Observable<void> {

    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    );
  }

  // Search employees by name
  searchEmployees(name: string): Observable<EmployeeResponse[]> {

    const params = new HttpParams()
      .set('name', name);

    return this.http.get<EmployeeResponse[]>(
      `${this.apiUrl}/search`,
      { params }
    );
  }

  filterEmployees(
    department: string,
    minSalary: number | null,
    maxSalary: number | null,
    page: number = 0,
    size: number = 10
    ): Observable<PageResponse<EmployeeResponse>> {

    let params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('sort', 'id,asc');

    if (department) {
      params = params.set('department', department);
    }

    if (minSalary !== null) {
      params = params.set('minSalary', minSalary);
    }

    if (maxSalary !== null) {
      params = params.set('maxSalary', maxSalary);
    }

    return this.http.get<PageResponse<EmployeeResponse>>(
      `${this.apiUrl}`,
      { params }
    );
  }


  // Unified Search + Filter + Pagination
  searchAndFilterEmployees(
    name: string,
    department: string,
    minSalary: number | null,
    maxSalary: number | null,
    page: number = 0,
    size: number = 10
  ): Observable<PageResponse<EmployeeResponse>> {

    let params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('sort', 'id,asc');

    if (name.trim()) {
      params = params.set('name', name.trim());
    }

    if (department) {
      params = params.set('department', department);
    }

    if (minSalary !== null) {
      params = params.set('minSalary', minSalary);
    }

    if (maxSalary !== null) {
      params = params.set('maxSalary', maxSalary);
    }

    return this.http.get<PageResponse<EmployeeResponse>>(
      this.apiUrl,
      { params }
    );
  }

}
