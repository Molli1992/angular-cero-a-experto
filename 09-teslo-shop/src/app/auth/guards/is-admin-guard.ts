import { inject } from '@angular/core';
import { Router, type CanMatchFn } from '@angular/router';
import { UserRoles } from '@auth/interfaces/auth-interface';
import { AuthService } from '@auth/services/auth-service';
import { firstValueFrom } from 'rxjs';

export const isAdminGuard: CanMatchFn = async () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  await firstValueFrom(authService.checkAuthStatus());

  const isAdmin = authService.isAdmin();

  if (isAdmin) return true;

  router.navigateByUrl('/');
  return false;
};
