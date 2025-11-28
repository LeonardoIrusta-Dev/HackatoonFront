import { Routes } from '@angular/router';

export const routes: Routes = [

  // === LOGIN COMO PÁGINA PRINCIPAL ===
{
  path: 'login',
  loadComponent: () =>
    import('./Login/login.component')
      .then(m => m.LoginComponent)
},

  // === APP PRINCIPAL CARGADA TRAS LOGIN ===
  {
    path: 'app',
    loadComponent: () =>
      import('./Shared/layout/layout.component')
        .then(m => m.AppLayoutComponent),

    children: [
      {
        path: '',
        redirectTo: 'registrar-visita',
        pathMatch: 'full'
      },
      {
        path: 'registrar-visita',
        loadComponent: () =>
          import('./Components/registrar-visita/registrar-visita.component')
            .then(m => m.RegistrarVisitaComponent)
      },
      {
        path: 'historial',
        loadComponent: () =>
          import('./Components/historial-visitas/historial-visitas.component')
            .then(m => m.HistorialVisitasComponent)
      },
      {
        path: 'ingreso',
        loadComponent: () =>
          import('./Components/registrar-ingreso-egreso/registrar-ingreso.component')
            .then(m => m.RegistrarIngresoComponent)
      },
      {
        path: 'egreso',
        loadComponent: () =>
          import('./Components/registrar-ingreso-egreso/registrar-egreso.component')
            .then(m => m.RegistrarEgresoComponent)
      }
    ]
  },

  // === RUTA POR DEFECTO → LOGIN ===
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // === CUALQUIER OTRA COSA → LOGIN ===
  { path: '**', redirectTo: 'login' }
];