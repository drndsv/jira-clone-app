import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { AuthService } from '../services/auth.service';

export const adminGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const authenticatedUser = authService.getAuthenticatedUser();
  if (!authenticatedUser) {
    return router.createUrlTree(['/login']);
  }

  if (
    authenticatedUser.role === 'admin' ||
    authenticatedUser.role === 'teamlead'
  ) {
    return true;
  }

  return router.createUrlTree(['/projects']);
};
