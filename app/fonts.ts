import localFont from 'next/font/local';

// Self-hosted, with automatic fallback metrics so the swap does not shift the layout.
export const fraunces = localFont({
  src: [
    { path: './fonts/fraunces-latin-wght-normal.woff2', style: 'normal', weight: '100 900' },
    { path: './fonts/fraunces-latin-wght-italic.woff2', style: 'italic', weight: '100 900' },
  ],
  variable: '--font-display',
  display: 'swap',
  fallback: ['Georgia', 'serif'],
});

export const dmSans = localFont({
  src: './fonts/dm-sans-latin-wght-normal.woff2',
  weight: '100 1000',
  variable: '--font-body',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
});
