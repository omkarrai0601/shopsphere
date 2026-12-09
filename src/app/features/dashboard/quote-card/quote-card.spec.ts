import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Subject } from 'rxjs';
import { QuoteCard } from './quote-card';
import { QuoteApi } from '../quote-api';
import { Quote } from '../../../models/quote';

describe('QuoteCard', () => {
  let fixture: ComponentFixture<QuoteCard>;
  let quote$: Subject<Quote>;

  beforeEach(async () => {
    quote$ = new Subject<Quote>();
    const fakeQuoteApi = { getRandom: () => quote$ };

    await TestBed.configureTestingModule({
      imports: [QuoteCard],
      providers: [{ provide: QuoteApi, useValue: fakeQuoteApi }],
    }).compileComponents();

    fixture = TestBed.createComponent(QuoteCard);
    await fixture.whenStable();
  });

  it('shows "Loading quote..." before the quote arrives', () => {
    expect(fixture.nativeElement.textContent).toContain('Loading quote...');
  });

  it('shows the quote and author after it arrives', async () => {
    quote$.next({ id: 1, quote: 'Test quote', author: 'Om' });
    await fixture.whenStable();

    const text = fixture.nativeElement.textContent;
    expect(text).toContain('Test quote');
    expect(text).toContain('Om');
  });
});
