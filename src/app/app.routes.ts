import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./auth/login/login.component').then(m => m.LoginComponent) },
  { path: 'home', loadComponent: () => import('./home/home.component').then(m => m.HomeComponent), canActivate: [authGuard] },
  { path: 'cuartos', loadComponent: () => import('./cuartos/lista-cuartos/lista-cuartos.component').then(m => m.ListaCuartosComponent), canActivate: [authGuard] },
  { path: 'reservaciones', loadComponent: () => import('./reservaciones/lista-reservaciones/lista-reservaciones.component').then(m => m.ListaReservacionesComponent), canActivate: [authGuard] },
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: '**', redirectTo: '/home' }
];
