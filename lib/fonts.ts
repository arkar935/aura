import { Instrument_Serif, JetBrains_Mono, Noto_Sans_Myanmar, Plus_Jakarta_Sans } from 'next/font/google';

export const fontSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

export const fontDisplay = Instrument_Serif({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  weight: '400',
  style: ['normal', 'italic'],
});

export const fontMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

export const fontBurmese = Noto_Sans_Myanmar({
  subsets: ['myanmar'],
  variable: '--font-burmese',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});
