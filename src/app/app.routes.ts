import { Routes } from '@angular/router';
import { Home } from '../app/home/home';
import { Login } from '../app/home/page/login/login';


export const routes: Routes = [
    {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    component: Login
  },
  {
    path: 'home',
    component: Home
  },
  {
    path: '**',
    redirectTo: 'home',
  },
];
