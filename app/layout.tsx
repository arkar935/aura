import type { Metadata, Viewport } from 'next';
import './globals.css';
import { ThemeProvider } from '@/lib/theme/ThemeContext';
import { LanguageProvider } from '@/lib/i18n/LanguageContext';
import { MotionProvider } from '@/components/MotionProvider';
import { PwaRegister } from '@/components/PwaRegister';
import { VercelInsights } from '@/components/VercelInsights';
import { fontSans, fontDisplay, fontMono, fontBurmese } from '@/lib/fonts';

const siteUrl = 'https://auraon.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Aura — Quiet studio',
  description: 'Quiet soundscapes and sitting practice in the browser.',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Aura',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: 'Aura — Quiet studio',
    description: 'Quiet soundscapes and sitting practice in the browser.',
    url: 'https://auraon.vercel.app/',
    type: 'website',
    images: [{ url: 'https://auraon.vercel.app/opengraph-image' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aura — Quiet studio',
    description: 'Quiet soundscapes and sitting practice in the browser.',
    images: ['https://auraon.vercel.app/opengraph-image'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'Aura',
      url: 'https://auraon.vercel.app/',
      description: 'Quiet soundscapes and sitting practice in the browser.',
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Aura',
      url: 'https://auraon.vercel.app/',
      applicationCategory: 'MultimediaApplication',
      operatingSystem: 'Web',
      description: 'Quiet soundscapes and sitting practice in the browser.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
  ],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F9F9F8' },
    { media: '(prefers-color-scheme: dark)', color: '#070709' },
  ],
};

const LANG_BOOTSTRAP = `(function(){try{var l=localStorage.getItem('aura_language_pref');if(l==='my'||l==='en'){document.documentElement.lang=l;if(l==='my')document.documentElement.classList.add('font-burmese')} }catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${fontSans.variable} ${fontDisplay.variable} ${fontMono.variable} ${fontBurmese.variable} dark antialiased selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black overflow-x-clip`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: LANG_BOOTSTRAP }} />
      </head>
      <body className="min-h-screen min-h-[100dvh] overflow-x-clip overflow-y-auto bg-[#fafafa] text-[#0a0a0a] dark:bg-[#050505] dark:text-[#ededed]" suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-black focus:text-white dark:focus:bg-white dark:focus:text-black focus:text-sm focus:font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black dark:focus:ring-white"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <MotionProvider>
          <ThemeProvider>
            <LanguageProvider>
              {children}
              <PwaRegister />
              <VercelInsights />
            </LanguageProvider>
          </ThemeProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
