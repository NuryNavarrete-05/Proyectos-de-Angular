import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-expenses',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './expenses.html',
  styleUrls: ['./expenses.css']
})
export class Expenses {
  saldoInicial: number = 0;

  // valores de cada gasto
  numero1: number = 0;
  numero2: number = 0;
  numero3: number = 0;
  numero4: number = 0;
  numero5: number = 0;
  numero6: number = 0;

  // calculamos el saldo restante
  get saldoRestante(): number {
    const totalGastos =
      (this.numero1 || 0) +
      (this.numero2 || 0) +
      (this.numero3 || 0) +
      (this.numero4 || 0) +
      (this.numero5 || 0) +
      (this.numero6 || 0);

    return (this.saldoInicial || 0) - totalGastos;
  }
}
