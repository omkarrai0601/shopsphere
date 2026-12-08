import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { QuoteCard } from './features/dashboard/quote-card/quote-card';


@Component({
  imports: [RouterOutlet, QuoteCard],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('shopsphere');

}
