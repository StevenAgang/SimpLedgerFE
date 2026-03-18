import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const NoAccessGuard: CanActivateFn = (route, state) => {
  // const router = inject(Router);
  // const token = document.cookie.split('; ').find((row) => row.startsWith('AccessToken' + '='));
  // console.log(token);
  // if (token) {
  //   return router.createUrlTree(['/home']);
  // } else {
  //   return true;
  // }
};
