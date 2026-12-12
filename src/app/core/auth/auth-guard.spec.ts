import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { authGuard } from './auth-guard';
import { guestGuard } from './guest-guard';
import { AuthStore } from './auth-store';

@Component({ template: 'page' })
class Dummy {}

describe('authGuard and guestGuard', () => {
  const isLoggedIn = signal(false);

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: 'login', component: Dummy, canActivate: [guestGuard] },
          { path: 'dashboard', component: Dummy, canMatch: [authGuard] },
          { path: 'products', component: Dummy, canMatch: [authGuard] },
        ]),
        { provide: AuthStore, useValue: { isLoggedIn } },
      ],
    });
  });

  async function goTo(url: string): Promise<string> {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(url);
    return TestBed.inject(Router).url;
  }

  it('authGuard sends a logged-out user to /login with the returnUrl', async () => {
    isLoggedIn.set(false);
    expect(await goTo('/products?q=phone')).toBe('/login?returnUrl=%2Fproducts%3Fq%3Dphone');
  });

  it('authGuard lets a logged-in user in', async () => {
    isLoggedIn.set(true);
    expect(await goTo('/products')).toBe('/products');
  });

  it('guestGuard sends a logged-in user away from /login', async () => {
    isLoggedIn.set(true);
    expect(await goTo('/login')).toBe('/dashboard');
  });

  it('guestGuard lets a logged-out user see /login', async () => {
    isLoggedIn.set(false);
    expect(await goTo('/login')).toBe('/login');
  });
});
