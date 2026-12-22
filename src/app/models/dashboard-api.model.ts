
export interface DashboardSummary {
  totalEmployees: number;
  activeEmployees: number;
  inactiveEmployees: number;
  onLeaveEmployees: number;
  totalDepartments: number;
}

export interface DepartmentEmployeeCount {
  departmentId: number;
  departmentName: string;
  employeeCount: number;
}

export interface ActivityLog {
  id: number;
  activityType: string;
  description: string;
  activityTime: string;
}