import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';  // provideHttpClientTesting()	Replace the internet with a fake internet. No request leaves your computer.
import { QuoteApi } from './quote-api';
import { API_BASE_URL } from '../../core/http/api.tokens';
import { Quote } from '../../models/quote';

describe('QuoteApi', () => {
  let service: QuoteApi;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: API_BASE_URL, useValue: 'https://fake-api.test' },   // { provide: API_BASE_URL, useValue: 'https://fake-api.test' }	Answer API_BASE_URL with a fake address.
      ],
    });
    service = TestBed.inject(QuoteApi);
    httpMock = TestBed.inject(HttpTestingController);  
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('calls /quotes/random on the API address and returns the quote', () => {
    const fakeQuote: Quote = { id: 1, quote: 'Test quote', author: 'Om' };
    let result: Quote | undefined;

    service.getRandom().subscribe((q) => (result = q)); // call the method. subscribe - means when the parcel arrives, put it in result.

    const req = httpMock.expectOne('https://fake-api.test/quotes/random');
    expect(req.request.method).toBe('GET');
    req.flush(fakeQuote);             

    expect(result).toEqual(fakeQuote);    
  });
});