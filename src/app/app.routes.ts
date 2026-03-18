import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Landing } from './pages/landing/landing';
import { EmailVerification } from './pages/email-verification/email-verification';
import { GoogleSignin } from './pages/google-signin/google-signin';
import { VerifyCodeToken } from './guards/page.guard';
import { Activate } from './pages/account-activation/activate';
import { NoAccessGuard } from './guards/no-access.guard';

export const routes: Routes = [
  {
    path: '',
    component: Landing,
  },
  {
    path: 'login',
    component: Login,
  },
  {
    path: 'register',
    component: Register,
  },
  {
    path: 'home',
    component: Home,
  },
  {
    path: 'verify/:token',
    component: EmailVerification,
    canActivate: [NoAccessGuard, VerifyCodeToken],
  },
  {
    path: 'signin',
    component: GoogleSignin,
  },
  {
    path: 'activate/account',
    component: Activate,
    canActivate: [NoAccessGuard],
  },
  {
    path: '**',
    component: Landing,
  },
];
