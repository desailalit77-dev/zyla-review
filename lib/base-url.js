// Always returns an absolute https URL without trailing slash, even if the env var is empty or has no scheme.
export function getBaseUrl() {
  let b = String(process.env.NEXT_PUBLIC_BASE_URL || '').trim().replace(/\/+$/, '');
  if (!b) return 'https://review.zyladigital.in';
  if (!/^https?:\/\//i.test(b)) b = 'https://' + b;
  return b;
}
