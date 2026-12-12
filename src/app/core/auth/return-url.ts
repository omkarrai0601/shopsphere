export function safeReturnUrl(url: string | null): string {
  const isInsideOurApp =
    url !== null && url.startsWith('/') && !url.startsWith('//') && !url.startsWith('/\\');

  return isInsideOurApp ? url : '/dashboard';
}
