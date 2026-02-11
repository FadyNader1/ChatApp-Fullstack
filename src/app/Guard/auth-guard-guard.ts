import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../Services/auth-service';

export const authGuardGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.UserIsLogin.value === true) {
    // المستخدم مسجّل دخول → يدخل عادي
    return true;
  }

  // مش مسجّل دخول → روح على login
  router.navigate(['/login']);
  return false;
};
