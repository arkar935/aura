import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/lib/theme/ThemeContext';
import { LanguageProvider } from '@/lib/i18n/LanguageContext';
import { MotionProvider } from '@/components/MotionProvider';
import { fontSans, fontDisplay, fontMono, fontBurmese } from '@/lib/fonts';

const siteUrl = process.env.APP_URL
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000');

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Aura — Generative Sound & Meditation',
  description: 'In-browser procedural sound engine with binaural beats, harmonic drones, and meditation guidance.',
  openGraph: {
    title: 'Aura — Generative Sound & Meditation',
    description: 'In-browser procedural sound engine with binaural beats, harmonic drones, and meditation guidance.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aura — Generative Sound & Meditation',
    description: 'In-browser procedural sound engine with binaural beats, harmonic drones, and meditation guidance.',
  },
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
      <body className="min-h-screen overflow-x-clip overflow-y-auto bg-[#fafafa] text-[#0a0a0a] dark:bg-[#050505] dark:text-[#ededed]" suppressHydrationWarning>
        <MotionProvider>
          <ThemeProvider>
            <LanguageProvider>
              {children}
            </LanguageProvider>
          </ThemeProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
