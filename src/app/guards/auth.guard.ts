
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';

import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = () => {

  const authService = inject(AuthService);
  const router = inject(Router);

  // Access token already available in memory
  if (authService.isAuthenticated()) {
    return true;
  }

  // After browser refresh, recover access token
  // using the HttpOnly refresh cookie
  return authService.refreshToken().pipe(
    map(() => true),

    catchError(() => {
      authService.clearAccessToken();

      return of(router.createUrlTree(['/login']));
    })
  );
};
