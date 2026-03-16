import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'trazabilidad',
    loadChildren: () =>
      import('./features/trazabilidad/trazabilidad.routes').then(
        (m) => m.TRAZABILIDAD_ROUTES
      ),
  },
  {
    path: '',
    redirectTo: 'trazabilidad/reporte',
    pathMatch: 'full',
  },
];
