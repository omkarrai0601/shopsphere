import { ChangeDetectionStrategy, Component } from '@angular/core';
import { QuoteCard } from '../quote-card/quote-card';

@Component({
  selector: 'app-dashboard-page',
  imports: [QuoteCard],
  templateUrl: './dashboard-page.html',
  styleUrl: './dashboard-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardPage {}
