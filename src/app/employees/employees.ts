import { Component, OnInit, inject, signal } from '@angular/core';

import { EmployeeService } from '../services/employee.service';
import { DepartmentService } from '../services/department.service';
import { FormsModule } from '@angular/forms';

import { EmployeeRequest, EmployeeResponse, PageResponse } from '../models/employee-api.model';

import { DepartmentResponse } from '../models/department-api.model';

import { EmployeeFormModal } from './employee-form-modal/employee-form-modal';
import { HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-employees',
  imports: [EmployeeFormModal, FormsModule],
  templateUrl: './employees.html',
  styleUrl: './employees.css',
})
export class Employees implements OnInit {
  private employeeService = inject(EmployeeService);
  private departmentService = inject(DepartmentService);

  employees = signal<EmployeeResponse[]>([]);
  departments = signal<DepartmentResponse[]>([]);

  loading = signal(false);
  errorMessage = signal('');

  showEmployeeModal = signal(false);
  selectedEmployee = signal<EmployeeResponse | null>(null);
  searchText = signal('');

  currentPage = signal(0);
  pageSize = signal(10);
  totalPages = signal(0);
  totalElements = signal(0);

  selectedDepartment = signal('');
  minSalary = signal<number | null>(null);
  maxSalary = signal<number | null>(null);

  savingEmployee = signal(false);

  ngOnInit(): void {
    this.loadEmployees();
    this.loadDepartments();
  }

  // Load Employees

  // Unified Load: Search + Filter + Pagination
  loadEmployees(page: number = this.currentPage(), size: number = this.pageSize()): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.employeeService
      .searchAndFilterEmployees(
        this.searchText().trim(),
        this.selectedDepartment(),
        this.minSalary(),
        this.maxSalary(),
        page,
        size,
      )
      .subscribe({
        next: (response) => {
          this.employees.set(response.content);

          this.currentPage.set(response.number);
          this.pageSize.set(response.size);
          this.totalPages.set(response.totalPages);
          this.totalElements.set(response.totalElements);

          this.loading.set(false);
        },
        error: (error) => {
          console.error('Employee API Error:', error);
          this.errorMessage.set('Unable to load employees.');
          this.loading.set(false);
        },
      });
  }

  // Load Departments for dropdown
  loadDepartments(): void {
    this.departmentService.getAllDepartments().subscribe({
      next: (response) => {
        this.departments.set(response);
      },
      error: (error) => {
        console.error('Department API Error:', error);
        this.errorMessage.set('Unable to load departments.');
      },
    });
  }

  // Open Add Employee Modal
  openEmployeeForm(): void {
    this.selectedEmployee.set(null);
    this.showEmployeeModal.set(true);
  }

  // Open Edit Employee Modal
  editEmployee(employee: EmployeeResponse): void {
    this.selectedEmployee.set({ ...employee });
    this.showEmployeeModal.set(true);
  }

  // Create or Update Employee
  saveEmployee(employee: EmployeeRequest): void {
    // Prevent multiple API requests
    if (this.savingEmployee()) {
      return;
    }

    this.savingEmployee.set(true);
    this.errorMessage.set('');

    const existingEmployee = this.selectedEmployee();

    const request$ = existingEmployee
      ? this.employeeService.updateEmployee(existingEmployee.id, employee)
      : this.employeeService.createEmployee(employee);

    request$.pipe(finalize(() => this.savingEmployee.set(false))).subscribe({
      next: (response) => {
        if (existingEmployee) {
          this.employees.update((list) =>
            list.map((item) => (item.id === response.id ? response : item)),
          );
        } else {
          this.loadEmployees(0, this.pageSize());
        }

        this.closeEmployeeModal();
      },

      error: (error) => {
        console.error('Save Employee API Error:', error);

        this.errorMessage.set(
          existingEmployee ? 'Unable to update employee.' : 'Unable to create employee.',
        );
      },
    });
  }

  // Delete Employee
  deleteEmployee(employeeId: number): void {
    const confirmed = window.confirm('Are you sure you want to delete this employee?');

    if (!confirmed) {
      return;
    }

    this.employeeService.deleteEmployee(employeeId).subscribe({
      next: () => {
        this.employees.update((list) => list.filter((employee) => employee.id !== employeeId));
      },
      error: (error) => {
        console.error('Delete Employee API Error:', error);

        this.errorMessage.set(
          error.status === 409
            ? 'Cannot delete employee because related records exist.'
            : 'Unable to delete employee. Please try again.',
        );
      },
    });
  }

  // Format Employment Status
  formatStatus(status: string | null): string {
    if (!status) {
      return 'Unknown';
    }

    return status.replace('_', ' ');
  }

  // Close Modal
  closeEmployeeModal(): void {
    this.showEmployeeModal.set(false);
    this.selectedEmployee.set(null);
  }

  searchEmployees(): void {
    this.currentPage.set(0);
    this.loadEmployees(0, this.pageSize());
  }

  clearSearch(): void {
    this.searchText.set('');
    this.currentPage.set(0);
    this.loadEmployees(0, this.pageSize());
  }

  goToPage(page: number): void {
    if (page < 0 || page >= this.totalPages()) {
      return;
    }

    this.loadEmployees(page);
  }

  previousPage(): void {
    this.goToPage(this.currentPage() - 1);
  }

  nextPage(): void {
    this.goToPage(this.currentPage() + 1);
  }

  changePageSize(size: number): void {
    this.pageSize.set(size);
    this.currentPage.set(0);
    this.loadEmployees(0, size);
  }

  filterEmployees(): void {
    this.currentPage.set(0);
    this.loadEmployees(0, this.pageSize());
  }

  clearFilters(): void {
    this.selectedDepartment.set('');
    this.minSalary.set(null);
    this.maxSalary.set(null);

    this.currentPage.set(0);
    this.loadEmployees(0, this.pageSize());
  }
}
