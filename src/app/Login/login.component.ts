import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../Shared/Services/auth.service';
import { SessionService } from '../Shared/Services/session.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
  <div class="login-container">

    <div class="login-box">
      <h1 class="title">Iniciar Sesión</h1>

      <form [formGroup]="form" (ngSubmit)="ingresar()">

        <div class="input-group">
          <input type="text" formControlName="usuario" required placeholder="Usuario" />
        </div>

        <div class="input-group">
          <input type="password" formControlName="password" required placeholder="Contraseña" />
        </div>

        <button class="btn" type="submit">
          Ingresar
        </button>
      </form>
    </div>

  </div>
  `,
  styles: [`

    /* Fondo gradiente moderno */
    .login-container {
      height: 100vh;
      width: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      background: linear-gradient(135deg, #4F7DFB, #41C7AF);
      padding: 20px;
      animation: fadeIn 0.6s ease;
    }

    /* Caja traslúcida tipo glass effect */
    .login-box {
      width: 100%;
      max-width: 400px;
      padding: 40px 30px;
      background: rgba(255, 255, 255, 0.13);
      backdrop-filter: blur(12px);
      border-radius: 16px;
      box-shadow: 0 8px 26px rgba(0,0,0,0.25);
      animation: slideUp 0.8s ease;
    }

    .title {
      text-align: center;
      font-size: 2rem;
      font-weight: 700;
      color: #fff;
      margin-bottom: 28px;
      letter-spacing: 1px;
    }

    .input-group {
      margin-bottom: 20px;
    }

    /* Input moderno */
    input {
      width: 100%;
      padding: 14px;
      font-size: 1.05rem;
      border-radius: 10px;
      border: none;
      outline: none;
      background: rgba(255, 255, 255, 0.22);
      color: white;
      box-shadow: 0 3px 12px rgba(0,0,0,0.15);
      transition: 0.2s;
    }

    input::placeholder {
      color: rgba(255,255,255,0.7);
    }

    input:focus {
      background: rgba(255,255,255,0.35);
      box-shadow: 0 4px 18px rgba(255,255,255,0.35);
    }

    .btn {
      width: 100%;
      padding: 14px;
      border: none;
      border-radius: 10px;
      background: #ffffff;
      font-size: 1.1rem;
      font-weight: 600;
      color: #3c6df7;
      cursor: pointer;
      transition: 0.25s;
      box-shadow: 0 4px 18px rgba(255,255,255,0.3);
    }

    .btn:hover {
      background: #dfe8ff;
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(255,255,255,0.4);
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    @keyframes slideUp {
      from { opacity: 0; transform: translateY(40px); }
      to { opacity: 1; transform: translateY(0); }
    }

  `]
})
export class LoginComponent {

  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private session = inject(SessionService);
  private router = inject(Router);

  form = this.fb.group({
    usuario: [''],
    password: ['']
  });

  ingresar() {
        this.session.setSession({
      nombre: 'Usuario Demo',
      rol: 'Recepcionista',    // <= ROL FIJO
      token: 'fake-token-123'  // <= cualquier string
    });

    // Redirigir al layout
    this.router.navigate(['/app']);
    
    // const { usuario, password } = this.form.value;

    // this.auth.login(usuario!, password!)
    //   .subscribe(info => {
    //     this.session.setSession({
    //       nombre: info.nombre,
    //       rol: info.rol,
    //       token: info.token
    //     });

    //     this.router.navigate(['/app']);
    //   });
  }
}