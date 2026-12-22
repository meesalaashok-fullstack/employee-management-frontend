import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Leave } from '../../models/leave.model';

@Component({
  selector: 'app-leave-form-modal',
  imports: [FormsModule],
  templateUrl: './leave-form-modal.html',
  styleUrl: './leave-form-modal.css'
})
export class LeaveFormModal {

  @Output() apply = new EventEmitter<Leave>();

  @Output() cancel = new EventEmitter<void>();

  leaveForm: Leave = this.getEmptyLeave();

  get totalDays(): number {
    if (!this.leaveForm.startDate || !this.leaveForm.endDate) {
      return 0;
    }

    const start = new Date(this.leaveForm.startDate + 'T00:00:00');
    const end = new Date(this.leaveForm.endDate + 'T00:00:00');

    if (end < start) {
      return 0;
    }

    const difference = end.getTime() - start.getTime();

    return Math.floor(difference / (1000 * 60 * 60 * 24)) + 1;
  }

  submitForm(): void {
    if (this.totalDays <= 0) {
      return;
    }

    const newLeave: Leave = {
      ...this.leaveForm,
      totalDays: this.totalDays,
      status: 'Pending'
    };

    this.apply.emit(newLeave);
  }

  closeModal(): void {
    this.cancel.emit();
  }

  private getEmptyLeave(): Leave {
    return {
      id: 0,
      employeeId: '',
      employeeName: '',
      leaveType: 'Casual Leave',
      startDate: '',
      endDate: '',
      totalDays: 0,
      reason: '',
      status: 'Pending'
    };
  }
}