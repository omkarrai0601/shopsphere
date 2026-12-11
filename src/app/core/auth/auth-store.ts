import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, catchError, switchMap, tap, throwError } from 'rxjs';
import { AuthApi } from './auth-api';
import { StorageService } from '../storage/storage.service';
import { setRememberMe } from '../storage/storage.factory';
import { TokenPair } from '../../models/auth';
import { AuthUser } from '../../models/user';

export type AuthStatus = 'anonymous' | 'loading' | 'authenticated';

const ACCESS_TOKEN_KEY = 'shopsphere.accessToken';
const REFRESH_TOKEN_KEY = 'shopsphere.refreshToken';

@Injectable({ providedIn: 'root' })
export class AuthStore {
  private readonly api = inject(AuthApi);
  private readonly storage = inject(StorageService);

  private readonly _user = signal<AuthUser | null>(null);
  private readonly _tokens = signal<TokenPair | null>(null);
  private readonly _status = signal<AuthStatus>('anonymous');

  readonly user = this._user.asReadonly();
  readonly tokens = this._tokens.asReadonly();
  readonly status = this._status.asReadonly();

  readonly isLoggedIn = computed(() => this._user() !== null);
  readonly isAdmin = computed(() => this._user()?.role === 'admin');
  readonly displayName = computed(() => {
    const user = this._user();
    return user ? `${user.firstName} ${user.lastName}` : '';
  });

  login(username: string, password: string, remember: boolean): Observable<AuthUser> {
    this._status.set('loading');
    setRememberMe(remember);

    return this.api.login(username, password).pipe(
      tap((res) =>
        this.saveTokens({ accessToken: res.accessToken, refreshToken: res.refreshToken }),
      ),
      switchMap((res) => this.api.me(res.accessToken)),
      tap((user) => {
        this._user.set(user);
        this._status.set('authenticated');
      }),
      catchError((error: unknown) => {
        this.clearSession();
        return throwError(() => error);
      }),
    );
  }

  /** Log out - forget the user and delete the tokens everywhere. */
  logout(): void {
    this.clearSession();
  }

  private saveTokens(tokens: TokenPair): void {
    this._tokens.set(tokens);
    this.storage.set(ACCESS_TOKEN_KEY, tokens.accessToken);
    this.storage.set(REFRESH_TOKEN_KEY, tokens.refreshToken);
  }

  private clearSession(): void {
    this._user.set(null);
    this._tokens.set(null);
    this._status.set('anonymous');
    this.storage.remove(ACCESS_TOKEN_KEY);
    this.storage.remove(REFRESH_TOKEN_KEY);
  }
}
