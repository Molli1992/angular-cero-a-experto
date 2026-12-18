import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '@auth/services/auth-service';
import { Alert } from '@shared/components/alert/alert';
import { AlertConfig } from '@shared/interfaces/alertInterfaces';
import { Observable } from 'rxjs';

@Component({
  selector: 'auth-login-page',
  imports: [RouterLink, ReactiveFormsModule, Alert],
  templateUrl: './login-page.html',
})
export class LoginPage {
  router = inject(Router);
  authService = inject(AuthService);
  formBuilder = inject(FormBuilder);
  hasError = signal(false);
  isPosting = signal(false);

  alertConfig: AlertConfig = {
    type: 'error',
    message: 'Please review the information.',
    onClick: () => this.hasError.set(false),
  };

  loginForm = this.formBuilder.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  showError() {
    this.hasError.set(true);
    setTimeout(() => {
      this.hasError.set(false);
    }, 5000);
  }

  onSubmit() {
    const { email, password } = this.loginForm.value;

    if (this.loginForm.invalid || !email || !password) {
      this.showError();
      return;
    }

    this.authService.login(email, password).subscribe((isAuthenticated) => {
      if (isAuthenticated) {
        this.router.navigateByUrl('/');
      }

      this.showError();
    });
  }
}
