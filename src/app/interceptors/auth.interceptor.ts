
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';

import {
  catchError,
  finalize,
  Observable,
  shareReplay,
  switchMap,
  throwError
} from 'rxjs';

import { AuthService } from '../services/auth.service';
import { AuthResponse } from '../models/auth.model';

// Share one refresh request across simultaneous API failures
let refreshRequest$: Observable<AuthResponse> | null = null;

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const authService = inject(AuthService);
  const router = inject(Router);

  const isAuthRequest = req.url.includes('/api/auth/');

  if (isAuthRequest) {
    return next(req);
  }

  const token = authService.getAccessToken();

  const authReq = token
    ? req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      })
    : req;

  return next(authReq).pipe(
    catchError(error => {

      // Refresh only when the server returns 401
      if (error.status !== 401 || !token) {
        return throwError(() => error);
      }

      // Create one shared refresh request
      if (!refreshRequest$) {
        refreshRequest$ = authService.refreshToken().pipe(
          finalize(() => {
            refreshRequest$ = null;
          }),
          shareReplay(1)
        );
      }

      return refreshRequest$.pipe(
        switchMap(response => {

          // Retry original request with new access token
          const retryRequest = req.clone({
            setHeaders: {
              Authorization: `Bearer ${response.accessToken}`
            }
          });

          return next(retryRequest);
        }),

        catchError(refreshError => {
          authService.clearAccessToken();
          router.navigate(['/login']);

          return throwError(() => refreshError);
        })
      );
    })
  );
};
