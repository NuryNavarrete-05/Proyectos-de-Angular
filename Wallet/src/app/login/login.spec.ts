import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';   

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
  standalone: true,
  imports: [FormsModule, CommonModule] 
})
export class Login {
  username: string = '';
  password: string = '';
  showUsername: boolean = false;
  showPassword: boolean = false;

  constructor(private router: Router) {}

  login() {
   
    this.showUsername = !this.username;
    this.showPassword = !this.password;

    if (this.showUsername || this.showPassword) {
      return;
    }

    if (this.username === 'Gabriela' && this.password === 'Nv@1029') {
      alert('Login successful!');
      this.router.navigateByUrl('/register');
    } else {
      alert('Invalid username or password. Please try again.');
    }
  }

  cancel() {
    this.username = '';
    this.password = '';
    this.showUsername = false;
    this.showPassword = false;
  }
}
