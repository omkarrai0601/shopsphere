import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-product-list-page',
  styleUrl: './product-list-page.css',
  templateUrl: './product-list-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductListPage {}
