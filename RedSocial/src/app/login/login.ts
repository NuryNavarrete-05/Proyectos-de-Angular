import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  password: string = '';
  email: string = '';
  showpassword: boolean = false;
  showemail: boolean = false;

  constructor(private router: Router) {}

  private validarPassword(password: string): boolean {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return regex.test(password);
  }

  login() {
    this.showemail = !this.email;
    this.showpassword = !this.password;

    if (this.showemail || this.showpassword) return;

    if (this.email === 'jona' && this.password === '1234') {
      alert('Login successful!');

      const token = 'token_' + new Date().getTime();
      localStorage.setItem('token', token);

      setTimeout(() => {
        localStorage.removeItem('token');
        alert('Tu sesión ha expirado, vuelve a iniciar sesión.');
        this.router.navigateByUrl('/login');
      }, 3 * 60 * 1000);

      this.router.navigateByUrl('/muro');
    } else {
      alert('Contraseña Incorrecta');
    }
  }

  cancel() {
    this.email = '';
    this.password = '';
    this.showemail = false;
    this.showpassword = false;
  }
}
