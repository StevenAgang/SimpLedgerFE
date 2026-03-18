import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthenticationService } from '../services/authentication/authentication-service';
import { catchError, map, of } from 'rxjs';

export const VerifyCodeToken: CanActivateFn = (route, state) => {
  const server = inject(AuthenticationService);
  const router = inject(Router);
  const token = route.paramMap.get('token');

  let contents: { id: number; email: string } = {
    id: 0,
    email: '',
  };

  if (token == null) {
    return router.createUrlTree(['/login']);
  }

  return server.authenticate(token).pipe(
    map((response) => {
      if (response.success == true) {
        server.setEmail(response.content?.email ?? '', response.content?.id ?? 0);
        return true;
      } else {
        return router.createUrlTree(['/login']);
      }
    }),
    catchError(() => of(router.createUrlTree(['/login']))),
  );
};
