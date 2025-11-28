import { Component, HostListener, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { SessionService } from '../Services/session.service';

export interface MenuItem {
  label: string;
  route: string;
  icon: string;
}

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatSidenavModule,
    MatToolbarModule,
    MatIconModule,
    MatListModule,
    MatButtonModule
  ],
  template: `
    <div class="app-shell">

      <!-- HEADER UNIFICADO -->
      <mat-toolbar class="header">

        <!-- Botón volver -->
        <button mat-icon-button class="back-btn" (click)="goBack()">
          <mat-icon>arrow_back</mat-icon>
        </button>

        <!-- Título -->
        <span class="header-title">Gestión de Visitas</span>

        <span class="spacer"></span>

        <!-- Botón menú -->
        <button mat-icon-button (click)="toggleSidenav(sidenav)">
          <mat-icon>menu</mat-icon>
        </button>

      </mat-toolbar>

      <!-- SIDENAV -->
      <mat-sidenav-container class="sidenav-container">

        <mat-sidenav #sidenav
          [mode]="isSmall ? 'over' : 'side'"
          [opened]="!isSmall || sidenavOpened"
          class="sidenav"
          (openedChange)="sidenavOpened = $event">

          <div class="brand">
            <div class="brand-dot"></div>
            <div class="brand-text">Visitas Loteria</div>
          </div>

          <mat-nav-list>

            <!-- === MENÚ DINÁMICO === -->
            <a mat-list-item
               *ngFor="let item of menuItems"
               (click)="navigate(item.route, sidenav)">

              <mat-icon>{{ item.icon || 'chevron_right' }}</mat-icon>
              <span>{{ item.label }}</span>
            </a>

          </mat-nav-list>

          <div class="sidenav-footer">
            <small>© {{ year }} • Organización</small>
          </div>

        </mat-sidenav>

        <mat-sidenav-content class="main-content">
          <main class="container">
            <router-outlet></router-outlet>
          </main>
        </mat-sidenav-content>

      </mat-sidenav-container>

    </div>
  `,
  styles: [`
    :host { display:block; height:100%; }

    /* === HEADER === */
    .header {
      height: 64px;
      background: #ffffff;
      color: #476EAE;
      border-bottom: 1px solid rgba(0,0,0,0.08);
      display: flex;
      align-items: center;
      padding: 0 12px;
    }

    .header-title {
      font-weight: 600;
      font-size: 1.15rem;
      margin-left: 10px;
    }

    .spacer {
      flex: 1;
    }

    .back-btn mat-icon {
      color: #476EAE;
    }

    /* === SIDENAV === */
    .sidenav-container {
      height: calc(100vh - 64px);
    }

    .sidenav {
      width: 260px;
      background: #ffffff; /* <-- FONDO BLANCO */
      padding: 12px 8px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      box-shadow: 2px 0 8px rgba(0,0,0,0.07);
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 14px 8px;
    }

    .brand-dot {
      width: 34px;
      height: 34px;
      border-radius: 8px;
      background: #476EAE;
      box-shadow: 0 2px 6px rgba(71,110,174,0.15);
    }

    .brand-text {
      font-weight: 600;
      font-size: 1.05rem;
      color: #476EAE;
    }

    mat-nav-list a.mat-list-item {
      border-radius: 8px;
      margin: 4px 6px;
      color: #222;
      font-weight: 500;
    }

    mat-nav-list a.mat-list-item:hover {
      background: #A7E39933;
    }

    mat-nav-list mat-icon {
      margin-right: 12px;
      color: #476EAE;
    }

    .sidenav-footer {
      margin-top: auto;
      padding: 10px;
      text-align: center;
      font-size: 12px;
      color: rgba(0,0,0,0.6);
    }

    .main-content {
      background: #fafafa;
      min-height: 100%;
      padding: 16px 0;
    }

    /* === RESPONSIVE === */
    @media (max-width: 960px) {
      .sidenav { width: 220px; }
    }

    @media (max-width: 599px) {
      .sidenav { width: 100%; max-width: 320px; }
      .container { padding: 12px; }
    }
  `]
})

export class AppLayoutComponent {

  private session = inject(SessionService);

  isSmall = false;
  sidenavOpened = false;
  year = new Date().getFullYear();

  menuItems: MenuItem[] = []; // <--- dinámico

  constructor(private router: Router){
    this.checkSize();

    // TOMAR EL ROL QUE TRAE TU SESSION SERVICE
    const rol = this.session.getRole();
    console.log(rol)
    if(rol)
    this.menuItems = this.getMenuByRole(rol);
  console.log(this.menuItems)
  }

  // === MENÚ SEGÚN ROL ===
  getMenuByRole(rol: string | null): MenuItem[] {
    if (rol === 'Autorizante') {
      return [
        { label: 'Registrar visita', route: '/app/registrar-visita', icon: 'edit' },
        { label: 'Autorizar visitas', route: '/app/autorizar', icon: 'verified_user' },
        { label: 'Ver visitas', route: '/app/historial', icon: 'history' },
      ];
    }

    if (rol === 'Recepcionista') {
      return [
        { label: 'Registrar visita inmediata', route: '/registrar-inmediata', icon: 'bolt' },
        { label: 'Ver visitas', route: '/app/historial', icon: 'history' },
        { label: 'Registrar ingreso', route: '/app/ingreso', icon: 'login' },
        { label: 'Registrar salida', route: '/app/egreso', icon: 'logout' },
      ];
    }

    // DEFAULT: visitante
    return [
      { label: 'Ver visitas', route: '/historial', icon: 'history' }
    ];
  }

  navigate(route: string, sidenav: any) {
    this.router.navigateByUrl(route);
    this.closeIfMobile(sidenav);
  }

  goBack() {
    this.router.navigateByUrl('/');
  }

  @HostListener('window:resize')
  onResize() { this.checkSize(); }

  private checkSize(){
    this.isSmall = window.innerWidth < 960;
    if (!this.isSmall) this.sidenavOpened = true;
  }

  toggleSidenav(sidenav: any){
    sidenav.toggle?.();
  }

  closeIfMobile(sidenav: any){
    if (this.isSmall) sidenav.close?.();
  }
}