import { Component, signal } from '@angular/core';

import { Leave } from '../models/leave.model';
import { LeaveFormModal } from './leave-form-modal/leave-form-modal';

@Component({
  selector: 'app-leaves',
  imports: [LeaveFormModal],
  templateUrl: './leaves.html',
  styleUrl: './leaves.css'
})
export class Leaves {

  leaves = signal<Leave[]>([
    {
      id: 1,
      employeeId: 'EMP001',
      employeeName: 'Rahul Sharma',
      leaveType: 'Sick Leave',
      startDate: '2026-12-22',
      endDate: '2026-12-23',
      totalDays: 2,
      reason: 'Fever and cold',
      status: 'Pending'
    },
    {
      id: 2,
      employeeId: 'EMP002',
      employeeName: 'Priya Reddy',
      leaveType: 'Casual Leave',
      startDate: '2026-12-15',
      endDate: '2026-12-16',
      totalDays: 2,
      reason: 'Personal work',
      status: 'Approved'
    },
    {
      id: 3,
      employeeId: 'EMP003',
      employeeName: 'Kiran Kumar',
      leaveType: 'Earned Leave',
      startDate: '2026-12-10',
      endDate: '2026-12-12',
      totalDays: 3,
      reason: 'Family function',
      status: 'Rejected'
    }
  ]);

  showLeaveModal = signal(false);

  // Open Apply Leave Modal
  openLeaveForm(): void {
    this.showLeaveModal.set(true);
  }

  // Apply for Leave
  applyLeave(leave: Leave): void {

    const newLeave: Leave = {
      ...leave,
      id: Math.max(0, ...this.leaves().map(item => item.id)) + 1
    };

    this.leaves.update(list => [
      newLeave,
      ...list
    ]);

    this.closeLeaveModal();
  }

  // Approve Leave
  approveLeave(leaveId: number): void {
    this.leaves.update(list =>
      list.map(leave =>
        leave.id === leaveId && leave.status === 'Pending'
          ? { ...leave, status: 'Approved' }
          : leave
      )
    );
  }

  // Reject Leave
  rejectLeave(leaveId: number): void {
    this.leaves.update(list =>
      list.map(leave =>
        leave.id === leaveId && leave.status === 'Pending'
          ? { ...leave, status: 'Rejected' }
          : leave
      )
    );
  }

  // Close Modal
  closeLeaveModal(): void {
    this.showLeaveModal.set(false);
  }

}