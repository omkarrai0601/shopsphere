import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { of, throwError } from 'rxjs';
import { LoginPage } from './login-page';
import { AuthStore } from '../../../core/auth/auth-store';

describe('LoginPage', () => {
  let fixture: ComponentFixture<LoginPage>;
  let page: HTMLElement;
  const fakeAuth = { status: signal('anonymous'), login: vi.fn() };
  const fakeRouter = { navigateByUrl: vi.fn() };
  const fakeRoute = { snapshot: { queryParamMap: convertToParamMap({}) } };

  beforeEach(async () => {
    fakeAuth.login.mockReset();
    fakeAuth.login.mockReturnValue(of({}));
    fakeRouter.navigateByUrl.mockReset();
    fakeRoute.snapshot.queryParamMap = convertToParamMap({});

    await TestBed.configureTestingModule({
      imports: [LoginPage],
      providers: [
        { provide: AuthStore, useValue: fakeAuth },
        { provide: Router, useValue: fakeRouter },
        { provide: ActivatedRoute, useValue: fakeRoute },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LoginPage);
    page = fixture.nativeElement;
    await fixture.whenStable();
  });

  function type(id: string, value: string): void {
    const input = page.querySelector<HTMLInputElement>(`#${id}`)!;
    input.value = value;
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new Event('blur'));
  }

  async function clickSignIn(): Promise<void> {
    page.querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
    await fixture.whenStable();
  }

  it('shows no errors before the user touches the form', () => {
    expect(page.textContent).not.toContain('is required');
  });

  it('shows "required" errors after an empty submit, and does not call login', async () => {
    await clickSignIn();

    expect(page.textContent).toContain('Username is required.');
    expect(page.textContent).toContain('Password is required.');
    expect(fakeAuth.login).not.toHaveBeenCalled();
  });

  it('shows the min-length error after the password field is touched', async () => {
    type('password', '123');
    await fixture.whenStable();

    expect(page.textContent).toContain('Password must be at least 6 characters.');
  });

  it('calls login with the form values, then goes to the dashboard', async () => {
    type('username', 'emilys');
    type('password', 'emilyspass');
    await clickSignIn();

    expect(fakeAuth.login).toHaveBeenCalledWith('emilys', 'emilyspass', false);
    expect(fakeRouter.navigateByUrl).toHaveBeenCalledWith('/dashboard');
  });

  it('after login, goes back to the returnUrl from the address bar', async () => {
    fakeRoute.snapshot.queryParamMap = convertToParamMap({ returnUrl: '/products' });
    type('username', 'emilys');
    type('password', 'emilyspass');
    await clickSignIn();

    expect(fakeRouter.navigateByUrl).toHaveBeenCalledWith('/products');
  });

  it('ignores a returnUrl that points to another website', async () => {
    fakeRoute.snapshot.queryParamMap = convertToParamMap({ returnUrl: 'https://evil.com' });
    type('username', 'emilys');
    type('password', 'emilyspass');
    await clickSignIn();

    expect(fakeRouter.navigateByUrl).toHaveBeenCalledWith('/dashboard');
  });

  it('shows "Invalid credentials" on a 400 and keeps the username', async () => {
    fakeAuth.login.mockReturnValue(throwError(() => new HttpErrorResponse({ status: 400 })));
    type('username', 'emilys');
    type('password', 'wrongpass');
    await clickSignIn();

    expect(page.textContent).toContain('Invalid credentials. Please try again.');
    expect(page.querySelector<HTMLInputElement>('#username')!.value).toBe('emilys');
  });

  it('shows or hides the password when the toggle is clicked', async () => {
    const input = page.querySelector<HTMLInputElement>('#password')!;
    expect(input.type).toBe('password');

    page.querySelector<HTMLButtonElement>('.toggle')!.click();
    await fixture.whenStable();

    expect(input.type).toBe('text');
  });
});
