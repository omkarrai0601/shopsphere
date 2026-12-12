import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthStore } from '../../../core/auth/auth-store';
import { Autofocus } from '../../../shared/directives/autofocus';
import { safeReturnUrl } from '../../../core/auth/return-url';

@Component({
  selector: 'app-login-page',
  imports: [ReactiveFormsModule, Autofocus],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginPage {
  private readonly auth = inject(AuthStore);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  protected readonly form = new FormGroup({
    username: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    password: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(6)],
    }),
    remember: new FormControl(false, { nonNullable: true }),
  });

  protected readonly showPassword = signal(false);
  protected readonly errorMessage = signal('');
  protected readonly loading = computed(() => this.auth.status() === 'loading');

  togglePassword(): void {
    this.showPassword.update((shown) => !shown);
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.errorMessage.set('');
    const { username, password, remember } = this.form.getRawValue();

    this.auth.login(username, password, remember).subscribe({
      next: () => {
        const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
        this.router.navigateByUrl(safeReturnUrl(returnUrl));
      },
      error: (error: unknown) => {
        this.errorMessage.set(this.messageFor(error));
        this.form.controls.password.reset();
      },
    });
  }

  private messageFor(error: unknown): string {
    if (error instanceof HttpErrorResponse && error.status === 0) {
      return 'You appear to be offline. Check your connection and try again.';
    }
    if (error instanceof HttpErrorResponse && error.status === 400) {
      return 'Invalid credentials. Please try again.';
    }
    return 'Something went wrong. Please try again.';
  }
}
