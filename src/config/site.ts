export const siteName = 'Yaman Shop & Travel';

const localAddress = 'http://localhost:3000';

// SITE_URL wins once a custom domain is set. Vercel gives the production
// domain without a scheme, so the scheme is added here.
export function getSiteUrl(): string {
  const explicit = process.env.SITE_URL;
  if (explicit) return explicit.replace(/\/$/, '');

  const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelDomain) return `https://${vercelDomain}`;

  return localAddress;
}
