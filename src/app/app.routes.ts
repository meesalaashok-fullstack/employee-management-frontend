
import { Routes } from '@angular/router';

import { Layout } from './layout/layout';
import { Dashboard } from './dashboard/dashboard';
import { Employees } from './employees/employees';
import { Departments } from './departments/departments';
import { Leaves } from './leaves/leaves';
import { Login } from './login/login';

import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    component: Login
  },
  {
    path: '',
    component: Layout,
    canActivate: [authGuard],
    children: [
      { path: 'dashboard', component: Dashboard },
      { path: 'employees', component: Employees },
      { path: 'departments', component: Departments },
      { path: 'leaves', component: Leaves },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];
