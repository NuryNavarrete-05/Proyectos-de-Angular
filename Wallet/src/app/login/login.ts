import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
  standalone: true,
  imports: [FormsModule, CommonModule]
})
export class LoginComponent {
  username = '';
  password = '';
  showUsername = false;
  showPassword = false;

  constructor(private router: Router, private authService: AuthService) {}

  login() {
    // Validar campos vacíos
    this.showUsername = !this.username;
    this.showPassword = !this.password;

    if (this.showUsername || this.showPassword) {
      alert('Por favor ingrese usuario y contraseña');
      return;
    }

    const success = this.authService.login(this.username, this.password);

    if (success) {
      console.log('Token generado:', localStorage.getItem('token')); 
      // Redireccionamiento al dashboard
      this.router.navigate(['/menu']);
    } else {
      alert('Usuario o contraseña incorrecta');
    }
  }

  cancel() {
    this.username = '';
    this.password = '';
    this.showUsername = false;
    this.showPassword = false;
  }
}