import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { LoginRequest, LoginResponse } from '../models/auth.model';
import { Observable, tap } from 'rxjs';
import { AuthStorage } from '../storage/authStorage.util';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private httpClient = inject(HttpClient);
  private baseUrl = `${environment.apiUrl}/auth`;

  public readonly currentToken = signal<string | null>(AuthStorage.getToken());
  public reason = signal<string | null>(null);

  public readonly payload = computed(() => {
    const token = this.currentToken();

    if (!token) {
      return null;
    }

    try {
      return JSON.parse(atob(token.split('.')[1]));
    } catch {
      return null;
    }
  });

  public readonly role = computed(() => this.payload()?.role ?? null);
  public readonly email = computed(() => this.payload()?.email ?? null);
  public readonly fullName = computed(() => this.payload()?.fullName ?? null);

  public readonly isLoggedIn = computed(() => {
    const token = this.currentToken();

    if (!token) {
      return false;
    }

    return !this.isTokenExpired();
  });

  public isTokenExpired(): boolean {
    const token = this.currentToken();

    if (!token) return false;

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return Date.now() >= payload.exp * 1000;
    } catch {
      return true;
    }
  }

  public login(request: LoginRequest): Observable<LoginResponse> {
    const api = `${this.baseUrl}/login`;

    return this.httpClient.post<LoginResponse>(api, request).pipe(
      tap((response) => {
        this.currentToken.set(response.token);
        AuthStorage.setToken(response.token);
      }),
    );
  }

  logout(reason: string | null = null): void {
    this.currentToken.set(null);
    AuthStorage.removeToken();

    this.reason.set(reason);
  }
}
