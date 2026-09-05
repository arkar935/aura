import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="main" className="min-h-screen min-h-[100dvh] bg-[#F9F9F8] text-[#0A0A0A] dark:bg-[#070709] dark:text-[#EDEDED] flex flex-col items-center justify-center px-6 text-center">
      <div className="space-y-4 max-w-sm">
        <div className="mx-auto w-10 h-10 bg-black text-white dark:bg-white dark:text-black flex items-center justify-center font-semibold text-sm">
          A
        </div>
        <h1 className="text-xl font-serif font-medium">Nothing here</h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          That path is empty. Return to the quiet studio.
        </p>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 font-burmese">
          ဤလမ်းကြောင်းတွင် ဘာမှမရှိပါ။ စတူဒီယိုသို့ ပြန်သွားပါ။
        </p>
        <Link
          href="/"
          className="inline-flex tap-target px-4 py-2 bg-black text-white dark:bg-white dark:text-black text-sm font-medium"
        >
          Aura home
        </Link>
      </div>
    </main>
  );
}
