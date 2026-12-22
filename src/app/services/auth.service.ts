import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, finalize } from 'rxjs';

import {
  AuthRequest,
  AuthResponse
} from '../models/auth.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);

  private readonly apiUrl = 'http://localhost:8080/api/auth';

  // Access token stays only in application memory
  private accessToken = signal<string | null>(null);

  // Read-only access to authentication state
  readonly isAuthenticated = () =>
    this.accessToken() !== null;

  // Login
  login(credentials: AuthRequest): Observable<AuthResponse> {

    return this.http.post<AuthResponse>(
      `${this.apiUrl}/login`,
      credentials,
      { withCredentials: true }
    ).pipe(
      tap(response => {
        this.accessToken.set(response.accessToken);
      })
    );
  }

  // Refresh access token using HttpOnly cookie
  refreshToken(): Observable<AuthResponse> {

    return this.http.post<AuthResponse>(
      `${this.apiUrl}/refresh`,
      {},
      { withCredentials: true }
    ).pipe(
      tap(response => {
        this.accessToken.set(response.accessToken);
      })
    );
  }

  // Get current access token
  getAccessToken(): string | null {

    return this.accessToken();
  }

  // Clear access token
  clearAccessToken(): void {

    this.accessToken.set(null);
  }

  // Logout
  logout(): Observable<string> {

    return this.http.post(
      `${this.apiUrl}/logout`,
      {},
      {
        withCredentials: true,
        responseType: 'text'
      }
    ).pipe(
      finalize(() => {
        this.clearAccessToken();
      })
    );
  }
}