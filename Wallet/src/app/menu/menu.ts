import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-menu',
  imports: [],
  templateUrl: './menu.html',
  styleUrl: './menu.css'
})
export class Menu {
  constructor(private router: Router) {}


   irCategoria() {
    this.router.navigate(['/expenses']);
  }

  irTarjeta() {
    this.router.navigate(['/dashboard']);
  }

  irBilletera() {
    this.router.navigate(['/home']);
  }


  cerrarSesion() {
    this.router.navigate(['/login']); // Redirige al login
  }
}
