import type { Metadata } from 'next';
import { HomeClient } from '@/components/HomeClient';

export const metadata: Metadata = {
  openGraph: {
    url: 'https://auraon.vercel.app/',
  },
};

/** Server entry: marketing HTML prerenders via LandingPage SSR; studio stays client-only. */
export default function Home() {
  return <HomeClient />;
}
