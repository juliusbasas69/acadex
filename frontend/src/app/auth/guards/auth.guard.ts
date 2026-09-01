import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const loginGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  // User is NOT logged in -> allow access to login page
  if (!auth.isLoggedIn()) {
    return true;
  }

  // User IS logged in -> redirect away from login page
  switch (auth.role()) {
    case 'ADMIN':
      return router.createUrlTree(['/admin/dashboard']);

    case 'PROFESSOR':
      return router.createUrlTree(['/professor/dashboard']);

    case 'STUDENT':
      return router.createUrlTree(['/dashboard']);

    default:
      auth.logout();
      return router.createUrlTree(['/login']);
  }
};

export const AdminGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.isTokenExpired()) {
    auth.logout('expired');
    console.log('OAKY');
    return router.createUrlTree(['/login']);
  }
  console.log(auth.role());
  return auth.role() === 'ADMIN' ? true : router.createUrlTree(['/login']);
};

export const ProfessorGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.isTokenExpired()) {
    return router.createUrlTree(['/login']);
  }

  return auth.role() === 'PROFESSOR' ? true : router.createUrlTree(['/login']);
};

export const StudentGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.isTokenExpired()) {
    return router.createUrlTree(['/login']);
  }

  return auth.role() === 'STUDENT' ? true : router.createUrlTree(['/login']);
};
