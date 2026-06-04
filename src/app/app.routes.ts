import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'pages/inicio',
    pathMatch: 'full',
  },
  {
    path: 'pages/inicio',
    loadComponent: () => import('./pages/inicio/inicio.page').then( m => m.InicioPage)
  },
  {
    path: 'pages/sumadora',
    loadComponent: () => import('./pages/sumadora/sumadora.page').then( m => m.SumadoraPage)
  },
  {
    path: 'pages/traductor',
    loadComponent: () => import('./pages/traductor/traductor.page').then( m => m.TraductorPage)
  },
  {
    path: 'pages/tabla',
    loadComponent: () => import('./pages/tabla/tabla.page').then( m => m.TablaPage)
  },
  {
    path: 'pages/experiencia',
    loadComponent: () => import('./pages/experiencia/experiencia.page').then( m => m.ExperienciaPage)
  },
];