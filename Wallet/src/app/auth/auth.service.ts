import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private token: string | null = null;
  private expirationTimeout: any;

  constructor(private router: Router) {}

  login(username: string, password: string): boolean {
    if (username === 'Gabriela' && password === 'Nv@1029') {
      this.token = Math.random().toString(36).substring(2,7).toUpperCase();
      localStorage.setItem('token', this.token);

      // Expiración de 1 minuto
      if (this.expirationTimeout) clearTimeout(this.expirationTimeout);
      this.expirationTimeout = setTimeout(() => {
        this.logout();
        alert('Su sesión ha expirado. Vuelva a iniciar sesión.');
      }, 60 * 1000); // 1 minuto

      return true;
    }
    return false;
  }

  logout(): void {
    this.token = null;
    localStorage.removeItem('token');
    if (this.expirationTimeout) clearTimeout(this.expirationTimeout);
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }
}
