import { safeReturnUrl } from './return-url';

describe('safeReturnUrl', () => {
  it('keeps a page inside our app', () => {
    expect(safeReturnUrl('/products/7')).toBe('/products/7');
    expect(safeReturnUrl('/products?q=phone')).toBe('/products?q=phone');
  });

  it('goes to the dashboard when there is no returnUrl', () => {
    expect(safeReturnUrl(null)).toBe('/dashboard');
    expect(safeReturnUrl('')).toBe('/dashboard');
  });

  it('refuses other websites', () => {
    expect(safeReturnUrl('https://evil.com')).toBe('/dashboard');
    expect(safeReturnUrl('//evil.com')).toBe('/dashboard');
    expect(safeReturnUrl('/\\evil.com')).toBe('/dashboard');
  });
});
