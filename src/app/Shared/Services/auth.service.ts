import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private api = '/api/auth/login';

  constructor(private http: HttpClient) {}

  login(usuario: string, password: string) {
    return this.http.post<{ token: string }>(this.api, { usuario, password })
      .pipe(
        map(resp => {
          const token = resp.token;
          const payload = JSON.parse(atob(token.split('.')[1]));

          const rol = payload.rol; // Visitante | Autorizante | Recepcionista
          const nombre = payload.nombre;

          return { token, rol, nombre };
        })
      );
  }
}