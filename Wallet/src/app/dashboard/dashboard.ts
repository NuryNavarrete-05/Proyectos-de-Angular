import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../auth/auth.service';
import { InactivityService } from '../auth/inactivity.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
  standalone: true,
  imports: [FormsModule, CommonModule]   
})
export class DashboardComponent {
  numero1: number | null = null;
  numero2: number | null = null;
  resultado: string = '0';
  activeTab: string = 'ingresos';

  constructor(
    private router: Router,
    private authService: AuthService,
    private inactivityService: InactivityService 
  ) {}

  setActiveTab(tab: string) {
    this.activeTab = tab;
  }

  logout() {
    this.authService.logout();
  }

  sumar() {
    const total = (this.numero1 || 0) - (this.numero2 || 0);
    this.resultado = new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP'
    }).format(total);
  }
}

