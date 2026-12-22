export interface DepartmentRequest {
  name: string;
  description?: string | null;
}

export interface DepartmentResponse {
  id: number;
  name: string;
  description: string | null;
}