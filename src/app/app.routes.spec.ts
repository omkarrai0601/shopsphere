import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { provideRouter, Router, TitleStrategy } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { of } from 'rxjs';
import { routes } from './app.routes';
import { AppTitleStrategy } from './core/layout/app-title-strategy';
import { QuoteApi } from './features/dashboard/quote-api';
import { signal } from '@angular/core';
import { AuthStore } from './core/auth/auth-store';

describe('App routes', () => {
  beforeEach(() => {
    const fakeQuoteApi = {
      getRandom: () => of({ id: 1, quote: 'Test quote', author: 'Om' }),
    };

    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes),
        { provide: TitleStrategy, useClass: AppTitleStrategy },
        { provide: QuoteApi, useValue: fakeQuoteApi },
        { provide: AuthStore, useValue: { isLoggedIn: signal(true) } },
      ],
    });
  });

  it('sends the empty path to /dashboard', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/');
    expect(TestBed.inject(Router).url).toBe('/dashboard');
  });

  it('shows the 404 page inside the shell for an unknown URL', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/prodcts/abc');
    const text = harness.routeNativeElement?.textContent ?? '';
    expect(text).toContain('Page not found');
    expect(text).toContain('ShopSphere');
  });

  it('sets the browser tab title for each page', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/cart');
    expect(TestBed.inject(Title).getTitle()).toBe('Cart · ShopSphere');
  });
});
