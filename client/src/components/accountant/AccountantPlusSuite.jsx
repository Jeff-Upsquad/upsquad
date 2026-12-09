"use client"
import ScrollReveal from '../ScrollReveal'

// One clear idea, right under the hero: the subscription is a human accountant
// plus the accounting suite they work in. Or, if the business already runs its
// own software, an accountant who works in that instead.
const ADDONS = ['Cashbook', 'Inventory', 'Payroll', 'CRM', 'Bots']

function PersonIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  )
}

export default function AccountantPlusSuite() {
  return (
    <section className="pb-16 lg:pb-20 px-5 sm:px-8 bg-white" aria-label="What the subscription includes">
      <div className="max-w-[1160px] mx-auto">
        <ScrollReveal>
          <div className="inline-flex items-center gap-2.5 mb-4">
            <span className="h-px w-8 accent-bar" />
            <span className="font-mono-tech text-xs uppercase tracking-[0.14em] text-text-secondary">
              What you&rsquo;re subscribing to
            </span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-text-primary tracking-[-0.025em] max-w-3xl">
            A human accountant, plus the accounting suite. One subscription.
          </h2>
          <p className="mt-4 text-base md:text-lg text-text-secondary leading-relaxed max-w-2xl">
            One monthly plan covers both: the accountant who does your books, and the software they
            work in.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="mt-9 overflow-hidden rounded-2xl border-[1.5px] border-black bg-white shadow-brutal">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 bg-[#0A0A0A] px-5 py-3">
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#FFFF99]">
                Included in your subscription
              </span>
              <span className="text-xs text-white/60">From ₹5,000/month · no separate software bill</span>
            </div>

            <div className="grid md:grid-cols-2">
              <div className="border-b border-[rgba(0,0,0,0.1)] p-6 sm:p-7 md:border-b-0 md:border-r">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#0A0A0A] text-[#FFFF99]">
                  <PersonIcon />
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold text-text-primary">Human accountant</h3>
                <p className="mt-1.5 text-sm text-text-secondary leading-relaxed">
                  A dedicated accountant assigned to your business — with backup cover and a Squad
                  Manager.
                </p>
              </div>

              <div className="relative p-6 sm:p-7">
                <span
                  className="hidden md:grid place-items-center absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border-[1.5px] border-black bg-white font-heading text-sm font-extrabold"
                  aria-hidden="true"
                >
                  +
                </span>
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#0A0A0A] text-[#FFFF99] font-heading text-base font-extrabold">
                  S
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold text-text-primary">Accounting suite</h3>
                <p className="mt-1.5 text-sm text-text-secondary leading-relaxed">
                  <strong className="text-text-primary">SquadBooks</strong> at the core, plus add-on
                  apps for the rest of the work.
                </p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {ADDONS.map((app) => (
                    <li
                      key={app}
                      className="rounded-full border border-[rgba(0,0,0,0.12)] px-2.5 py-1 text-[11px] font-semibold text-text-secondary"
                    >
                      + {app}
                    </li>
                  ))}
                </ul>
                <a
                  href="/squadbooks/"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-text-primary underline decoration-[1.5px] underline-offset-4 hover:opacity-70"
                >
                  Explore the accounting suite
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-[rgba(0,0,0,0.1)] bg-surface-secondary px-5 py-4">
              <p className="text-sm text-text-secondary">
                Already using Tally, Zoho Books, QuickBooks or your own software? Keep it — we&rsquo;ll
                assign an accountant who already works in it.
              </p>
              <a
                href="#your-software"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-text-primary underline decoration-[1.5px] underline-offset-4 hover:opacity-70"
              >
                See how
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M9 7h8v8" />
                </svg>
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
