import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-historial-visitas',
  standalone: true,
  imports: [CommonModule, MatTableModule],
  templateUrl: './historial-visitas.component.html',
  styleUrls: ['./historial-visitas.component.css',]
})
export class HistorialVisitasComponent {
  displayedColumns = ['nombre', 'documento', 'motivo'];

  data = [
    { nombre: 'Juan Pérez', documento: '12345678', motivo: 'Reunión' },
    { nombre: 'Ana Torres', documento: '87654321', motivo: 'Entrega' }
  ];
}