import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-registrar-ingreso',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="wrapper">

      <div class="card">
        <h2>Registrar Ingreso</h2>

        <div class="form-control">
          <label>Número de documento</label>
          <input type="text" [(ngModel)]="documento" placeholder="Ej: 12345678" />
        </div>

        <button class="btn" (click)="registrar()">
          Registrar
        </button>
      </div>

    </div>
  `,
  styles: [`
    /* === Evita scroll en móviles y usa viewport real === */
    .wrapper {
      min-height: 80dvh; /* mejor que 100vh */
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #476EAE, #48B3AF);
      padding: 16px;
      box-sizing: border-box;
    }

    .card {
      width: 100%;
      max-width: 380px;
      background: rgba(255,255,255,0.9);
      backdrop-filter: blur(6px);
      padding: 28px;
      border-radius: 18px;
      box-shadow: 0 8px 24px rgba(0,0,0,0.25);
      animation: fadeIn 0.35s ease-out;
      box-sizing: border-box;
    }

    h2 {
      text-align: center;
      font-size: 1.7rem;
      margin-bottom: 22px;
      font-weight: 600;
      color: #2c3e50;
    }

    .form-control {
      display: flex;
      flex-direction: column;
      margin-bottom: 20px;
    }

    label {
      font-weight: 500;
      margin-bottom: 6px;
      color: #333;
    }

    input {
      padding: 12px;
      border-radius: 8px;
      border: 2px solid #A7E399;
      font-size: 1rem;
      transition: 0.25s;
      width: 100%;
      box-sizing: border-box;
    }

    input:focus {
      outline: none;
      border-color: #48B3AF;
      box-shadow: 0 0 6px rgba(72,179,175,0.4);
    }

    .btn {
      width: 100%;
      padding: 14px;
      background: #48B3AF;
      border: none;
      border-radius: 10px;
      color: white;
      font-size: 1.15rem;
      font-weight: 600;
      cursor: pointer;
      transition: 0.2s;
    }

    .btn:hover {
      background: #3ea29d;
      transform: translateY(-2px);
    }

    /* Mejor animación en móviles */
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(12px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `]
})
export class RegistrarIngresoComponent {
  documento: string = '';

  registrar() {
    console.log('Documento ingresado:', this.documento);
  }
}