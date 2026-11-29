//Service

import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';                          // Bring in the type for "data that arrives later"
import { API_BASE_URL } from '../../core/http/api.tokens';  // Tokens gets used here.
import { Quote } from '../../models/quote';                 // The model gets used here.

@Injectable({ providedIn: 'root' })                         // This class is a service. Make one copy for the whole app, and give it to anyone who asks.
export class QuoteApi {
  private readonly http = inject(HttpClient);               // Angular, give me the API-calling tool.
  private readonly baseUrl = inject(API_BASE_URL);          // Angular, give me the value under API_BASE_URL. The base url is 'https://dummyjson.com'.

  getRandom(): Observable<Quote> {                                      // A method named getRandom. It returns a quote that arrives later.
    return this.http.get<Quote>(`${this.baseUrl}/quotes/random`);       // Call the API with GET at https://dummyjson.com/quotes/random. <Quote> tells TypeScript the answer has the Quote shape.
  }
}