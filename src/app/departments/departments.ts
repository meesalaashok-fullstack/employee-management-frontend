
import { Component, OnInit, inject, signal } from '@angular/core';

import { DepartmentService } from '../services/department.service';
import {
  DepartmentRequest,
  DepartmentResponse
} from '../models/department-api.model';

import { DepartmentFormModal } from './department-form-modal/department-form-modal';

@Component({
  selector: 'app-departments',
  imports: [DepartmentFormModal],
  templateUrl: './departments.html',
  styleUrl: './departments.css'
})
export class Departments implements OnInit {

  private departmentService = inject(DepartmentService);

  departments = signal<DepartmentResponse[]>([]);
  loading = signal(false);
  errorMessage = signal('');

  showDepartmentModal = signal(false);
  selectedDepartment = signal<DepartmentResponse | null>(null);

  ngOnInit(): void {
    this.loadDepartments();
  }

  loadDepartments(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.departmentService.getAllDepartments().subscribe({
      next: (response) => {
        this.departments.set(response);
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Department API Error:', error);
        this.errorMessage.set('Unable to load departments.');
        this.loading.set(false);
      }
    });
  }

  openDepartmentForm(): void {
    this.selectedDepartment.set(null);
    this.showDepartmentModal.set(true);
  }

  editDepartment(department: DepartmentResponse): void {
    this.selectedDepartment.set({ ...department });
    this.showDepartmentModal.set(true);
  }

  saveDepartment(department: DepartmentRequest): void {

    const existingDepartment = this.selectedDepartment();

    if (existingDepartment) {

      this.departmentService.updateDepartment(
        existingDepartment.id,
        department
      ).subscribe({
        next: (updatedDepartment) => {
          this.departments.update(list =>
            list.map(item =>
              item.id === updatedDepartment.id
                ? updatedDepartment
                : item
            )
          );

          this.closeDepartmentModal();
        },
        error: (error) => {
          console.error('Update Department API Error:', error);
          this.errorMessage.set('Unable to update department.');
        }
      });

    } else {

      this.departmentService.createDepartment(department).subscribe({
        next: (createdDepartment) => {
          this.departments.update(list => [
            ...list,
            createdDepartment
          ]);

          this.closeDepartmentModal();
        },
        error: (error) => {
          console.error('Create Department API Error:', error);
          this.errorMessage.set('Unable to create department.');
        }
      });
    }
  }


  deleteDepartment(departmentId: number): void {

    const confirmed = window.confirm(
      'Are you sure you want to delete this department?'
    );

    if (!confirmed) {
      return;
    }

    this.departmentService.deleteDepartment(departmentId).subscribe({
      next: () => {
        this.departments.update(list =>
          list.filter(item => item.id !== departmentId)
        );
      },
      error: (error) => {
        console.error('Delete Department API Error:', error);

        this.errorMessage.set(
          error.status === 409
            ? 'Cannot delete department because employees are assigned to it.'
            : 'Unable to delete department. Please try again.'
        );
      }
    });
  }


  closeDepartmentModal(): void {
    this.showDepartmentModal.set(false);
    this.selectedDepartment.set(null);
  }
}
