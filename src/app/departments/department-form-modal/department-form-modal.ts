
import {
  Component,
  EventEmitter,
  Input,
  Output,
  OnChanges,
  SimpleChanges,
  inject,
  signal
} from '@angular/core';

import { FormsModule } from '@angular/forms';

import {
  DepartmentRequest,
  DepartmentResponse
} from '../../models/department-api.model';
import { AiService } from '../../services/ai.service';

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

  private aiService = inject(AiService);

generatingDescription = signal(false);
aiErrorMessage = signal('');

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

  generateDescription(): void {

  const departmentName = this.departmentForm.name.trim();

  if (!departmentName) {
    this.aiErrorMessage.set('Please enter department name first.');
    return;
  }

  this.generatingDescription.set(true);
  this.aiErrorMessage.set('');

  this.aiService.generateDepartmentDescription(departmentName)
    .subscribe({
      next: (response) => {
        this.departmentForm.description = response.description;
        this.generatingDescription.set(false);
      },
      error: (error) => {
        console.error('AI Description Error:', error);

        this.aiErrorMessage.set(
          'Unable to generate description. Please try again.'
        );

        this.generatingDescription.set(false);
      }
    });
}
}
