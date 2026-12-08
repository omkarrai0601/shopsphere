import { InjectionToken } from '@angular/core';


export interface AppConfig {
  tokenExpiryMins: number;   // how long a login lasts (minutes)
  inactivityMins: number;    // idle minutes before session expiring pops up
  pageSizes: number[];       // choices for products per page
  currency: string;          // money format
  freeShippingOver: number;  // shipping is free above this cart total 
  shippingFee: number;       // shipping cost below that 
}


export const APP_CONFIG = new InjectionToken<AppConfig>('APP_CONFIG'); // <appconfig> the value behind this label has the appconfig


export const DEFAULT_APP_CONFIG: AppConfig = {
  tokenExpiryMins: 30,
  inactivityMins: 15,
  pageSizes: [8, 16, 24],
  currency: 'GBP',
  freeShippingOver: 50,
  shippingFee: 4.99,
};