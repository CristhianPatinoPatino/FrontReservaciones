import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../service/auth.service';

export const roleGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const expectedRole = route.data['expectedRole'];

  if (!authService.isAuthenticated()) {
    router.navigate(['/login']);
    return false;
  }

  if (expectedRole === 'ROLE_ADMIN' && authService.isAdmin()) {
    return true;
  }

  if (expectedRole === 'ROLE_USER' && (authService.isUser() || authService.isAdmin())) {
    return true;
  }

  router.navigate(['/home']);
  return false;
};
