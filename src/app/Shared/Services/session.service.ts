import { Injectable, signal } from '@angular/core';

export interface UserSession {
  nombre: string;
  rol: 'Visitante' | 'Autorizante' | 'Recepcionista';
  token: string;
}

@Injectable({ providedIn: 'root' })
export class SessionService {

  usuario = signal<UserSession | null>(null);

  setSession(session: UserSession) {
    this.usuario.set(session);
  }

  clear() {
    this.usuario.set(null);
  }

  getRole() {
    return this.usuario()?.rol;
  }

  isLogged() {
    return this.usuario() !== null;
  }
}