import {
  Component,
  EventEmitter,
  Input,
  Output,
  OnChanges,
  SimpleChanges,
  ViewChild,
} from '@angular/core';

import { FormsModule, NgForm } from '@angular/forms';

import { EmployeeRequest, EmployeeResponse } from '../../models/employee-api.model';

import { DepartmentResponse } from '../../models/department-api.model';

@Component({
  selector: 'app-employee-form-modal',
  imports: [FormsModule],
  templateUrl: './employee-form-modal.html',
  styleUrl: './employee-form-modal.css',
})
export class EmployeeFormModal implements OnChanges {
  @Input() employee: EmployeeResponse | null = null;

  @Input() departments: DepartmentResponse[] = [];

  @Input() saving = false;

  @ViewChild('employeeNgForm') employeeNgForm!: NgForm;

  submitted = false;

  @Output() save = new EventEmitter<EmployeeRequest>();

  @Output() cancel = new EventEmitter<void>();

  employeeForm: EmployeeRequest = this.getEmptyEmployee();

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['employee']) {
      this.employeeForm = this.employee
        ? {
            firstName: this.employee.firstName,
            lastName: this.employee.lastName,
            email: this.employee.email,
            departmentId: this.employee.departmentId,
            salary: this.employee.salary,
            joiningDate: this.employee.joiningDate,
            address: this.employee.address,
            phoneNumber: this.employee.phoneNumber,
            dateOfBirth: this.employee.dateOfBirth,
            gender: this.employee.gender,
            profilePhoto: this.employee.profilePhoto,
            emergencyContact: this.employee.emergencyContact,
            designation: this.employee.designation,
            employmentStatus: this.employee.employmentStatus,
          }
        : this.getEmptyEmployee();
      this.submitted = false;
    }
  }

  todayDate = this.getTodayDate();

  private getTodayDate(): string {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }

  get isEditMode(): boolean {
    return this.employee !== null;
  }

  submitForm(): void {
    this.submitted = true;

    if (this.saving || !this.employeeNgForm.valid || this.employeeForm.departmentId <= 0) {
      this.employeeNgForm.control.markAllAsTouched();
      return;
    }

    this.save.emit({ ...this.employeeForm });
  }

  closeModal(): void {
    this.cancel.emit();
  }

  private getEmptyEmployee(): EmployeeRequest {
    return {
      firstName: '',
      lastName: '',
      email: '',
      departmentId: 0,
      salary: 0,
      joiningDate: '',
    };
  }
}
