import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { AuthResponse, AuthStatus, User } from '@auth/interfaces/auth-interface';
import { catchError, map, Observable, of, tap } from 'rxjs';
import { environment } from 'src/environments/environment.development';

const baseUrl = environment.baseUrl;

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private _authStatus = signal<AuthStatus>(AuthStatus.Checking);
  private _user = signal<User | null>(null);
  private _token = signal<string | null>(null);

  private http = inject(HttpClient);

  checkAuthStatusResource = rxResource({
    stream: () => this.checkAuthStatus(),
  });

  authStatus = computed<AuthStatus>(() => {
    if (this._authStatus() === AuthStatus.Checking) return AuthStatus.Checking;
    if (this._user()) return AuthStatus.Authenticated;
    return AuthStatus.NotAuthenticated;
  });

  user = computed<User | null>(() => this._user());

  token = computed<string | null>(() => this._token());

  login(email: string, password: string): Observable<boolean> {
    return this.http
      .post<AuthResponse>(`${baseUrl}/auth/login`, {
        email: email,
        password: password,
      })
      .pipe(
        tap((resp) => {
          this._user.set(resp.user);
          this._token.set(resp.token);
          this._authStatus.set(AuthStatus.Authenticated);
          localStorage.setItem('token', resp.token);
        }),
        map(() => true),
        catchError(() => {
          this._user.set(null);
          this._token.set(null);
          this._authStatus.set(AuthStatus.NotAuthenticated);

          return of(false);
        }),
      );
  }

  checkAuthStatus(): Observable<boolean> {
    const token = localStorage.getItem('token');

    if (!token) {
      this._user.set(null);
      this._token.set(null);
      this._authStatus.set(AuthStatus.NotAuthenticated);

      return of(false);
    }

    return this.http
      .get<AuthResponse>(`${baseUrl}/auth/check-status`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .pipe(
        tap((resp) => {
          this._user.set(resp.user);
          this._token.set(resp.token);
          this._authStatus.set(AuthStatus.Authenticated);
          localStorage.setItem('token', resp.token);
        }),
        map(() => true),
        catchError(() => {
          this._user.set(null);
          this._token.set(null);
          this._authStatus.set(AuthStatus.NotAuthenticated);

          return of(false);
        }),
      );
  }
}
