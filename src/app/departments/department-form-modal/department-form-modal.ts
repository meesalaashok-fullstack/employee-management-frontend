
import {
  Component,
  EventEmitter,
  Input,
  Output,
  OnChanges,
  SimpleChanges
} from '@angular/core';

import { FormsModule } from '@angular/forms';

import {
  DepartmentRequest,
  DepartmentResponse
} from '../../models/department-api.model';

@Component({
  selector: 'app-department-form-modal',
  imports: [FormsModule],
  templateUrl: './department-form-modal.html',
  styleUrl: './department-form-modal.css'
})
export class DepartmentFormModal implements OnChanges {

  @Input() department: DepartmentResponse | null = null;

  @Output() save = new EventEmitter<DepartmentRequest>();

  @Output() cancel = new EventEmitter<void>();

  departmentForm: DepartmentRequest = this.getEmptyDepartment();

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['department']) {
      this.departmentForm = this.department
        ? {
            name: this.department.name,
            description: this.department.description
          }
        : this.getEmptyDepartment();
    }
  }

  get isEditMode(): boolean {
    return this.department !== null;
  }

  submitForm(): void {
    this.save.emit({ ...this.departmentForm });
  }

  closeModal(): void {
    this.cancel.emit();
  }

  private getEmptyDepartment(): DepartmentRequest {
    return {
      name: '',
      description: ''
    };
  }
}
