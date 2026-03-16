import { Routes } from '@angular/router';

export const TRAZABILIDAD_ROUTES: Routes = [
  {
    path: 'reporte',
    loadComponent: () =>
      import('./pages/reporte-trazabilidad-page/reporte-trazabilidad-page.component').then(
        (m) => m.ReporteTrazabilidadPageComponent
      ),
  },
  {
    path: '',
    redirectTo: 'reporte',
    pathMatch: 'full',
  },
];
