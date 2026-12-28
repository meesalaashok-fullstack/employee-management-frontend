import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface DepartmentDescriptionRequest {
  departmentName: string;
}

export interface DepartmentDescriptionResponse {
  description: string;
}

@Injectable({
  providedIn: 'root'
})
export class AiService {

  private http = inject(HttpClient);

  private readonly apiUrl = 'http://localhost:8080/api/ai';

  generateDepartmentDescription(
    departmentName: string
  ): Observable<DepartmentDescriptionResponse> {

    return this.http.post<DepartmentDescriptionResponse>(
      `${this.apiUrl}/department-description`,
      { departmentName }
    );
  }
}