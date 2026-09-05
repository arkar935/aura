import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy — Aura',
  description: 'How Aura keeps session data in your browser.',
  alternates: {
    canonical: '/privacy',
  },
  openGraph: {
    title: 'Privacy — Aura',
    description: 'How Aura keeps session data in your browser.',
    url: 'https://auraon.vercel.app/privacy',
  },
};

export default function PrivacyPage() {
  return (
    <main id="main" className="min-h-screen min-h-[100dvh] bg-[#F9F9F8] text-[#0A0A0A] dark:bg-[#070709] dark:text-[#EDEDED]">
      <div className="mx-auto max-w-2xl px-4 sm:px-8 py-16 sm:py-24 space-y-10">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          <Link href="/" className="underline underline-offset-4 hover:text-black dark:hover:text-white">
            Aura
          </Link>
          <span className="mx-2 text-zinc-300 dark:text-zinc-700">·</span>
          Privacy
        </p>

        <section className="space-y-4">
          <h1 className="text-3xl sm:text-4xl font-serif font-medium tracking-tight">Privacy</h1>
          <p className="text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
            Aura is a quiet studio in the browser. Session history, language, theme, mixes, timers, and
            sitting progress stay on this device. There is no account and no practice data uploaded to Aura
            servers.
          </p>
          <p className="text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
            Clearing site data in your browser removes local Aura state. Aura does not sync across devices.
          </p>
          <p className="text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
            Hosting may use cookieless Vercel Analytics and Speed Insights for traffic and performance.
            Those tools do not receive your mixes, timers, or meditation notes.
          </p>
        </section>

        <section className="space-y-4 border-t border-black/10 dark:border-white/10 pt-8">
          <h2 className="text-xl font-serif font-medium">ကိုယ်ရေးလုံခြုံမှု</h2>
          <p className="text-base text-zinc-700 dark:text-zinc-300 leading-relaxed font-burmese">
            Aura သည် browser ထဲရှိ တိတ်ဆိတ်သော စတူဒီယိုဖြစ်သည်။ အသုံးပြုမှု မှတ်တမ်း၊ ဘာသာစကား၊ အလင်းအမှောင်၊
            ရောစပ်မှု၊ အချိန်မှတ်တမ်းနှင့် ထိုင်ရှုမှတ်မှု တိုးတက်မှုများကို ဤစက်တွင်သာ သိမ်းသည်။ အကောင့်မလိုပါ။
            လေ့ကျင့်မှု အချက်အလက်များကို Aura ဆာဗာသို့ မပို့ပါ။
          </p>
          <p className="text-base text-zinc-700 dark:text-zinc-300 leading-relaxed font-burmese">
            Browser တွင် site data ဖျက်ပါက ဒေသခံ Aura အချက်အလက်များ ပျောက်သွားမည်။ စက်များအကြား မချိတ်ဆက်ပါ။
          </p>
          <p className="text-base text-zinc-700 dark:text-zinc-300 leading-relaxed font-burmese">
            Hosting အတွက် cookieless Vercel Analytics / Speed Insights ကို အသုံးပြုနိုင်သည်။ သင့် အသံရောစပ်မှု၊
            အချိန်မှတ်တမ်း သို့မဟုတ် ထိုင်ရှုမှတ်မှု မှတ်စုများကို မရယူပါ။
          </p>
        </section>

        <p className="text-sm text-zinc-600 dark:text-zinc-400 pt-4">
          <Link href="/support" className="underline underline-offset-4 hover:text-black dark:hover:text-white">
            Support
          </Link>
        </p>
      </div>
    </main>
  );
}
