import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const supabaseUrl = new URL(
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? 'http://127.0.0.1:56321',
);

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      new URL(`${supabaseUrl.origin}/storage/v1/object/public/**`),
    ],
    // Needed only for the local database, never for a hosted one.
    dangerouslyAllowLocalIP: ['127.0.0.1', 'localhost'].includes(
      supabaseUrl.hostname,
    ),
  },
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

export default withNextIntl(nextConfig);
