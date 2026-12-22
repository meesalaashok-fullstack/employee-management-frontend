
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  private authService = inject(AuthService);
  private router = inject(Router);

  username = '';
  password = '';

  loading = signal(false);
  errorMessage = signal('');

  onLogin(): void {
    if (!this.username.trim() || !this.password) {
      this.errorMessage.set('Please enter username and password.');
      return;
    }

    this.loading.set(true);
    this.errorMessage.set('');

    this.authService.login({
      username: this.username,
      password: this.password
    }).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/dashboard']);
      },
      error: (error) => {
        this.loading.set(false);

        this.errorMessage.set(
          error.status === 401
            ? 'Invalid username or password.'
            : 'Login failed. Please try again.'
        );
      }
    });
  }
}
