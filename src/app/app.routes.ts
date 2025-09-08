import { Routes } from '@angular/router';
import { LoginPage } from './login/login-page/login-page';
import { ForgotPassword } from './forgot-password/forgot-password';
import { SignUp } from './sign-up/sign-up';
import { SideNavbar } from './side-navbar/side-navbar';
import { Dashboard } from './side-navbar/dashboard/dashboard';
import { Products } from './side-navbar/products/products';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginPage },
  { path: 'forgot-password', component: ForgotPassword },
  { path: 'sign-up', component: SignUp },

  {
    path: 'sidebar',
    component: SideNavbar,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: Dashboard },
      { path: 'products', component: Products },
    ],
  },
];
