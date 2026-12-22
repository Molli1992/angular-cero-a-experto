import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '@auth/services/auth-service';
import { AuthStatus } from '@auth/interfaces/auth-interface';

@Component({
  selector: 'front-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './front-navbar.html',
})
export class FrontNavbar {
  authService = inject(AuthService);
  isAdmin = this.authService.isAdmin;
  readonly AuthStatus = AuthStatus;
}
