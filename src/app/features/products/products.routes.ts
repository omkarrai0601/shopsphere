import { Routes } from '@angular/router';
import { ProductListPage } from './product-list-page/product-list-page';

export const PRODUCTS_ROUTES: Routes = [
  { path: '', component: ProductListPage, title: 'Products' },
];
