import { Injectable, NgZone } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class InactivityService {
  private timeoutId: any;

  constructor(
    private router: Router,
    private authService: AuthService,
    private ngZone: NgZone
  ) {
    this.setupEvents();
    this.resetTimer();
  }

  private setupEvents() {
    const events = ['click', 'mousemove', 'keydown', 'scroll'];
    events.forEach(event => {
      window.addEventListener(event, () => this.resetTimer());
    });
  }

  private resetTimer() {
    if (this.timeoutId) clearTimeout(this.timeoutId);
    this.timeoutId = setTimeout(() => {
      this.ngZone.run(() => {
        alert('Página expirada por inactividad.');
        this.authService.logout();
        this.router.navigate(['/login']);
      });
    }, 60 * 1000); // 1 minuto
  }
}
