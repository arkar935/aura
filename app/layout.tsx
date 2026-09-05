import type { Metadata, Viewport } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import './globals.css';
import { ThemeProvider } from '@/lib/theme/ThemeContext';
import { LanguageProvider } from '@/lib/i18n/LanguageContext';
import { MotionProvider } from '@/components/MotionProvider';
import { PwaRegister } from '@/components/PwaRegister';
import { fontSans, fontDisplay, fontMono, fontBurmese } from '@/lib/fonts';

const siteUrl = process.env.APP_URL
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000');

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Aura — Quiet studio',
  description: 'Quiet soundscapes and sitting practice in the browser.',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Aura',
  },
  icons: {
    icon: [
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: 'Aura — Quiet studio',
    description: 'Quiet soundscapes and sitting practice in the browser.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aura — Quiet studio',
    description: 'Quiet soundscapes and sitting practice in the browser.',
  },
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
        <MotionProvider>
          <ThemeProvider>
            <LanguageProvider>
              {children}
              <PwaRegister />
              <Analytics />
              <SpeedInsights />
            </LanguageProvider>
          </ThemeProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
