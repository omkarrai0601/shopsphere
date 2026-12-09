import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { App } from './app';
import { QuoteApi } from './features/dashboard/quote-api';

describe('App', () => {
  beforeEach(async () => {
    const fakeQuoteApi = {
      getRandom: () => of({ id: 1, quote: 'Test quote', author: 'Om' }),
    };

    await TestBed.configureTestingModule({
      imports: [App],
      providers: [{ provide: QuoteApi, useValue: fakeQuoteApi }],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Shopsphere');
  });
});
