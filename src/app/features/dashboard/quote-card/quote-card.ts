import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';  //Turn the tracking number into a signal
import { QuoteApi } from '../quote-api';

@Component({
  imports: [],
  selector: 'app-quote-card',
  styleUrl: './quote-card.css',
  templateUrl: './quote-card.html',
  changeDetection: ChangeDetectionStrategy.OnPush,  // Only redraw me when my data changes. It's faster. Angular 22 does this by default.
})
export class QuoteCard {
  private readonly quoteAPI = inject(QuoteApi);
  protected readonly quote = toSignal(this.quoteAPI.getRandom()); // this.quoteAPI.getRandom() -> Ask the service for a quote. You get the tracking number (Observable).  // Protected -> The HTML file is allowed to use it
}


