export type EmploymentStatus =
  | 'ACTIVE'
  | 'INACTIVE'
  | 'ON_LEAVE';

export interface EmployeeRequest {
  firstName: string;
  lastName: string;
  email: string;
  departmentId: number;
  salary: number;
  joiningDate: string;

  address?: string | null;
  phoneNumber?: string | null;
  dateOfBirth?: string | null;
  gender?: string | null;
  profilePhoto?: string | null;
  emergencyContact?: string | null;
  designation?: string | null;
  employmentStatus?: EmploymentStatus | null;
}

export interface EmployeeResponse {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  departmentId: number;
  departmentName: string;
  salary: number;
  joiningDate: string;

  address: string | null;
  phoneNumber: string | null;
  dateOfBirth: string | null;
  gender: string | null;
  profilePhoto: string | null;
  emergencyContact: string | null;
  designation: string | null;
  employmentStatus: EmploymentStatus | null;
}

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  numberOfElements: number;
  first: boolean;
  last: boolean;
  empty: boolean;
}