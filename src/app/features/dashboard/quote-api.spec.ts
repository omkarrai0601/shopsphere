import { TestBed } from '@angular/core/testing';
import { QuoteApi } from './quote-api';

describe('QuoteApi', () => {
  let service: QuoteApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(QuoteApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
