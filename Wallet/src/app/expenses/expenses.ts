import { Component, LOCALE_ID } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule, registerLocaleData } from '@angular/common';
import localeEsCO from '@angular/common/locales/es-CO';

registerLocaleData(localeEsCO);

@Component({
  selector: 'app-expenses',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './expenses.html',
  styleUrls: ['./expenses.css'],
  providers: [{ provide: LOCALE_ID, useValue: 'es-CO' }]
})
export class Expenses {
  saldoInicial: number = 0;
  saldoRestante: number = 0;

  constructor() {
    this.saldoRestante = this.saldoInicial;
  }

  // Cuando el usuario escribe un gasto y presiona Enter
  restarGasto(event: any) {
    const valor = Number(event.target.value);
    if (!isNaN(valor)) {
      this.saldoRestante -= valor;
      event.target.value = ''; // limpiamos el input
    }
  }

  // Cuando cambia el saldo inicial, reiniciamos el saldo restante
  actualizarSaldoInicial() {
    this.saldoRestante = this.saldoInicial;
  }
}
