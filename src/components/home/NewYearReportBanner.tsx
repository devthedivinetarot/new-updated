import Link from 'next/link';

/**
 * New Year Report banner — first thing visitors see on the home page,
 * right under the header. Links to the written (PDF) tarot report page.
 *
 * The report year flips to next year from October onwards, matching the
 * default year on /reports.
 */
function reportYear(): number {
  const now = new Date();
  return now.getMonth() >= 9 ? now.getFullYear() + 1 : now.getFullYear();
}

export default function NewYearReportBanner() {
  const year = reportYear();

  return (
    <section
      aria-label={`New Year ${year} tarot report`}
      className="relative z-20 border-b border-[#e9b949]/30 bg-gradient-to-r from-[#2a1206] via-[#3b1d08] to-[#2a1206]"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 px-4 py-4 text-center sm:flex-row sm:justify-between sm:gap-6 sm:py-3 sm:text-left lg:px-6">
        <div className="min-w-0">
          <p className="font-serif text-lg leading-snug text-[#f5d98a] sm:text-xl">
            ✨ Your New Year {year} Tarot Report is here
          </p>
          <p className="mt-1 text-sm text-white/80">
            12 cards for your year with month-by-month guidance — a personal PDF on your email, in Hindi, English or Hinglish.
          </p>
        </div>
        <Link
          href="/reports"
          className="btn-cta-pulse inline-flex w-full shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#e9b949] to-[#f59e0b] px-6 py-3 text-base font-semibold text-black shadow-lg shadow-[#e9b949]/20 transition-transform hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f5d98a] focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:w-auto"
        >
          Get New Year Report →
        </Link>
      </div>
    </section>
  );
}
