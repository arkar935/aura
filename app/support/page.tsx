import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Support — Aura',
  description: 'Quiet help for using Aura in the browser.',
  alternates: {
    canonical: '/support',
  },
  openGraph: {
    title: 'Support — Aura',
    description: 'Quiet help for using Aura in the browser.',
    url: 'https://auraon.vercel.app/support',
  },
};

export default function SupportPage() {
  return (
    <main id="main" className="min-h-screen min-h-[100dvh] bg-[#F9F9F8] text-[#0A0A0A] dark:bg-[#070709] dark:text-[#EDEDED]">
      <div className="mx-auto max-w-2xl px-4 sm:px-8 py-16 sm:py-24 space-y-10">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          <Link href="/" className="underline underline-offset-4 hover:text-black dark:hover:text-white">
            Aura
          </Link>
          <span className="mx-2 text-zinc-300 dark:text-zinc-700">·</span>
          Support
        </p>

        <section className="space-y-4">
          <h1 className="text-3xl sm:text-4xl font-serif font-medium tracking-tight">Support</h1>
          <p className="text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
            Aura runs in this tab. Press Launch, then Play. Prefer headphones. On iPhone, keep Aura open for
            steadier sound when switching apps.
          </p>
          <p className="text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
            Language and theme live in the header. Mixes and sits stay local — refresh carefully if you clear
            site data. Aura is a listening and sitting studio, not a clinic or medical service.
          </p>
        </section>

        <section className="space-y-4 border-t border-black/10 dark:border-white/10 pt-8">
          <h2 className="text-xl font-serif font-medium">FAQ</h2>
          <dl className="space-y-5 text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
            <div className="space-y-1">
              <dt className="font-medium text-[#0A0A0A] dark:text-[#EDEDED]">No sound?</dt>
              <dd>Tap Play once (browsers need a gesture). Check mute and master volume. Headphones help with binaural beds.</dd>
            </div>
            <div className="space-y-1">
              <dt className="font-medium text-[#0A0A0A] dark:text-[#EDEDED]">Lost mixes or history?</dt>
              <dd>Aura stores state in this browser only. Clearing site data or another device will not restore it.</dd>
            </div>
            <div className="space-y-1">
              <dt className="font-medium text-[#0A0A0A] dark:text-[#EDEDED]">How to reach us</dt>
              <dd>
                There is no support inbox in-app. For issues with this deployment, use the project README on the
                source you run from, or open feedback where you found Aura.
              </dd>
            </div>
          </dl>
        </section>

        <section className="space-y-4 border-t border-black/10 dark:border-white/10 pt-8">
          <h2 className="text-xl font-serif font-medium">အကူအညီ</h2>
          <p className="text-base text-zinc-700 dark:text-zinc-300 leading-relaxed font-burmese">
            Aura သည် ဤ tab တွင် အလုပ်လုပ်သည်။ Launch နှိပ်ပြီး Play နှိပ်ပါ။ နားကြပ်သုံးရန် အကြံပြုသည်။ iPhone တွင်
            အက်ပ်ပြောင်းလဲချိန် အသံပိုတည်ငြိမ်စေရန် Aura ကို ဖွင့်ထားပါ။
          </p>
          <p className="text-base text-zinc-700 dark:text-zinc-300 leading-relaxed font-burmese">
            ဘာသာစကားနှင့် အလင်းအမှောင်ကို header တွင် ပြောင်းနိုင်သည်။ ရောစပ်မှုနှင့် ထိုင်ရှုမှတ်မှုများသည် စက်တွင်းတွင်သာ
            ရှိသည်။ Aura သည် နားဆင်ခြင်းနှင့် ထိုင်ခြင်း စတူဒီယိုဖြစ်ပြီး ဆေးခန်း သို့မဟုတ် ဆေးကုသမှု မဟုတ်ပါ။
          </p>
          <dl className="space-y-5 text-base text-zinc-700 dark:text-zinc-300 leading-relaxed font-burmese">
            <div className="space-y-1">
              <dt className="font-medium text-[#0A0A0A] dark:text-[#EDEDED]">အသံမထွက်?</dt>
              <dd>Play ကို တစ်ကြိမ်နှိပ်ပါ။ Mute နှင့် volume ကို စစ်ပါ။ Binaural အတွက် နားကြပ်သုံးပါ။</dd>
            </div>
            <div className="space-y-1">
              <dt className="font-medium text-[#0A0A0A] dark:text-[#EDEDED]">မှတ်တမ်းပျောက်?</dt>
              <dd>Aura သည် ဤ browser တွင်သာ သိမ်းသည်။ Site data ဖျက်ပါက ပြန်မရနိုင်ပါ။</dd>
            </div>
            <div className="space-y-1">
              <dt className="font-medium text-[#0A0A0A] dark:text-[#EDEDED]">ဆက်သွယ်ရန်</dt>
              <dd>အက်ပ်တွင်း inbox မရှိပါ။ ဤ deployment အတွက် README သို့မဟုတ် Aura ကို ရှာတွေ့သောနေရာမှ တုံ့ပြန်ပါ။</dd>
            </div>
          </dl>
        </section>

        <p className="text-sm text-zinc-600 dark:text-zinc-400 pt-4">
          <Link href="/privacy" className="underline underline-offset-4 hover:text-black dark:hover:text-white">
            Privacy
          </Link>
        </p>
      </div>
    </main>
  );
}
