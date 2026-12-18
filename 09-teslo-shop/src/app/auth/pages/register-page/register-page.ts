import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '@auth/services/auth-service';
import { Alert } from '@shared/components/alert/alert';
import { AlertConfig } from '@shared/interfaces/alertInterfaces';
import { isFieldOneEqualFieldTwo } from '@shared/utils/form-utils';

@Component({
  selector: 'auth-register-page',
  imports: [RouterLink, ReactiveFormsModule, Alert],
  templateUrl: './register-page.html',
})
export class RegisterPage {
  router = inject(Router);
  authService = inject(AuthService);
  formBuilder = inject(FormBuilder);
  hasError = signal(false);

  alertConfig: AlertConfig = {
    type: 'error',
    message: 'Please review the information.',
    onClick: () => this.hasError.set(false),
  };

  registerForm = this.formBuilder.group(
    {
      fullName: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      repeatPassword: ['', [Validators.required, Validators.minLength(6)]],
    },
    {
      validators: [isFieldOneEqualFieldTwo('password', 'repeatPassword')],
    },
  );

  showError() {
    this.hasError.set(true);
    setTimeout(() => {
      this.hasError.set(false);
    }, 5000);
  }

  onSubmit() {
    const { fullName, email, password } = this.registerForm.value;

    if (this.registerForm.invalid || !fullName || !email || !password) {
      this.showError();
      return;
    }

    this.authService.register(fullName, email, password).subscribe((isAuthenticated) => {
      if (isAuthenticated) {
        this.router.navigateByUrl('/');
      }

      this.showError();
    });
  }
}
