import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

const SITE_URL = 'https://hassif-abdulgafar.pages.dev';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Hassif Abdulgafar (Abdul) — Software Developer & Website Designer | Websites That Sell',
  description:
    'Abdul is a software developer and website designer building high-converting websites, landing pages and online stores for ambitious businesses. Message for a free consultation.',
  authors: [{ name: 'Abdul' }],
  robots: 'index, follow',
  alternates: { canonical: '/' },
  icons: {
    icon: [{ url: '/assets/favicon.svg', type: 'image/svg+xml' }],
  },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Hassif Abdulgafar (Abdul) — Developer & Designer',
    title: 'Hassif Abdulgafar (Abdul) — I Build Websites That Sell.',
    description:
      'High-converting websites, landing pages and online stores for businesses that want to look expensive and sell like crazy. DM for a free consultation.',
    locale: 'en_US',
    images: [
      {
        url: '/assets/images/og-cover.jpg',
        width: 1200,
        height: 630,
        alt: 'Abdul (Hassif Abdulgafar) — software developer and website designer. I build websites that sell.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hassif Abdulgafar (Abdul) — I Build Websites That Sell.',
    description: 'High-converting websites, landing pages and online stores. DM for a free consultation.',
    images: ['/assets/images/og-cover.jpg'],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'dark light',
  themeColor: '#0A0A0F',
};

// Runs before first paint.
const JS_CLASS_SCRIPT = "document.documentElement.classList.replace('no-js', 'js');";
const THEME_SCRIPT = `(function () {
  try {
    if (localStorage.getItem('theme') === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    }
  } catch (e) {}
})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="no-js" suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          href="/assets/fonts/manrope-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/assets/fonts/instrument-serif-italic.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <script dangerouslySetInnerHTML={{ __html: JS_CLASS_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body id="top">{children}</body>
    </html>
  );
}
