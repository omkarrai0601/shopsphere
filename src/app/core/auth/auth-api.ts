//Services fetch, components show.

import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { APP_CONFIG } from '../config/app-config';
import { API_BASE_URL } from '../http/api.tokens';
import { LoginRequest, LoginResponse, TokenPair } from '../../models/auth';
import { AuthUser } from '../../models/user';

@Injectable({ providedIn: 'root' })
export class AuthApi {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_BASE_URL);
  private readonly config = inject(APP_CONFIG);

  login(username: string, password: string): Observable<LoginResponse> {
    const body: LoginRequest = {
      username,
      password,
      expiresInMins: this.config.tokenExpiryMins,
    };
    return this.http.post<LoginResponse>(`${this.baseUrl}/auth/login`, body);
  }

  me(accessToken: string): Observable<AuthUser> {
    const headers = new HttpHeaders({ Authorization: `Bearer ${accessToken}` });
    return this.http.get<AuthUser>(`${this.baseUrl}/auth/me`, { headers });
  }

  refresh(refreshToken: string): Observable<TokenPair> {
    const body = { refreshToken, expiresInMins: this.config.tokenExpiryMins };
    return this.http.post<TokenPair>(`${this.baseUrl}/auth/refresh`, body);
  }
}
