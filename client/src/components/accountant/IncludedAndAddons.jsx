"use client"
import ScrollReveal from '../ScrollReveal'
import WhatsAppIcon from '../WhatsAppIcon'
import { accountantPlans } from '../../data/accountantPlans'
import { subscriptionIncluded, subscriptionAddons, subscriptionPriceSteps } from '../../data/accountant'

// Sales line for custom quotes — same business WhatsApp number the rest of
// the accountant page uses.
const WA_NUMBER = '919995266385'
const quoteWaLink = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
  "Hi UpSquad, I'd like a quote for the accountant subscription for my business."
)}`

const rupees = (amount) => `\u20b9${amount.toLocaleString('en-IN')}`

// Explainer script §2 — starting price, what the plan covers by default and
// the optional add-ons, as a standalone section for the explainer page.
export default function IncludedAndAddons() {
  return (
    <section className="py-16 lg:py-20 px-5 sm:px-8 bg-surface-secondary">
      <div className="max-w-[1160px] mx-auto">
        <ScrollReveal>
          <div className="inline-flex items-center gap-2.5 mb-4">
            <span className="h-px w-8 accent-bar" />
            <span className="font-mono-tech text-xs uppercase tracking-[0.14em] text-text-secondary">
              What&rsquo;s included
            </span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-text-primary tracking-[-0.025em] max-w-3xl">
            Everything below is included by default.
          </h2>
          <p className="mt-4 text-base md:text-lg text-text-secondary leading-relaxed max-w-2xl">
            One subscription covers your business&rsquo;s accounting requirements — attach add-ons
            only if you need them.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <div className="mt-9 overflow-hidden rounded-2xl border-[1.5px] border-black bg-white shadow-brutal">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 bg-[#0A0A0A] px-5 py-3 sm:px-7">
              <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.14em] text-[#FFFF99]">
                Starting price
              </span>
              <span className="text-xs text-white/60">First 2 months are a trial period</span>
            </div>

            <div className="grid lg:grid-cols-3 lg:divide-x lg:divide-black/10">
              {accountantPlans.map((plan) => (
                <div key={plan.id} className="border-b border-black/10 p-6 sm:p-7 lg:border-b-0">
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-text-secondary">
                    {plan.name}
                  </p>
                  <h3 className="mt-1.5 font-heading text-base font-bold text-text-primary">
                    {plan.audience}
                  </h3>
                  <p className="mt-3 font-heading text-3xl xl:text-4xl font-extrabold tracking-[-0.03em] text-text-primary">
                    {rupees(plan.amount)}
                    <span className="text-sm font-semibold text-text-secondary">/month</span>
                  </p>
                  <p className="mt-1.5 text-xs font-semibold text-text-primary">For the first 2 months</p>
                  <p className="mt-1 text-xs leading-relaxed text-text-secondary">{plan.description}</p>
                </div>
              ))}
              <div className="p-6 sm:p-7">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-text-secondary">
                  Custom
                </p>
                <h3 className="mt-1.5 font-heading text-base font-bold text-text-primary">Other businesses</h3>
                <p className="mt-3 font-heading text-3xl font-extrabold tracking-[-0.03em] text-text-primary">
                  Get a quote
                </p>
                <p className="mt-1.5 text-xs font-semibold text-text-primary">For the first 2 months</p>
                <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                  Tell us about your business and we&rsquo;ll share a price on WhatsApp.
                </p>
                <a
                  href={quoteWaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 btn-gradient px-5 py-2.5 text-xs font-semibold"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <ul className="grid gap-4 border-t border-black/10 bg-surface-secondary px-5 py-5 sm:px-7 md:grid-cols-3">
              {subscriptionPriceSteps.map((step) => (
                <li key={step.label}>
                  <p className="text-sm font-semibold text-text-primary">{step.label}</p>
                  <p className="mt-1 text-xs leading-relaxed text-text-secondary">{step.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>

        <div className="mt-6 grid lg:grid-cols-[1.4fr_1fr] gap-6">
          <ScrollReveal>
            <div className="bg-white rounded-2xl border border-[rgba(0,0,0,0.08)] shadow-sm p-6 sm:p-7 h-full">
              <h3 className="font-heading text-lg font-bold text-text-primary mb-1">
                Your plan covers
              </h3>
              <p className="text-sm text-text-secondary mb-5">
                All of this is included in your subscription by default.
              </p>
              <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3.5">
                {subscriptionIncluded.map((item) => (
                  <li key={item.title} className="flex items-start gap-2.5">
                    <svg className="w-4 h-4 mt-0.5 shrink-0 text-brand-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <div>
                      <p className="text-sm font-semibold text-text-primary">{item.title}</p>
                      <p className="text-xs text-text-secondary mt-0.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div className="bg-white rounded-2xl border border-dashed border-[rgba(0,0,0,0.15)] p-6 sm:p-7 h-full">
              <h3 className="font-heading text-lg font-bold text-text-primary mb-1">
                Optional add-ons
              </h3>
              <p className="text-sm text-text-secondary mb-5">
                Attach them if your business needs them.
              </p>
              <ul className="divide-y divide-[rgba(0,0,0,0.06)]">
                {subscriptionAddons.map((addon) => (
                  <li key={addon.title} className="flex items-start justify-between gap-4 py-2.5">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-text-primary">+ {addon.title}</p>
                      <p className="text-xs text-text-secondary mt-0.5 leading-relaxed">{addon.desc}</p>
                    </div>
                    <p className="shrink-0 text-right text-sm font-bold text-text-primary whitespace-nowrap">
                      <span className="block text-[10px] font-medium uppercase tracking-wide text-text-muted">from</span>
                      {addon.price}
                      <span className="text-xs font-medium text-text-secondary">{addon.unit}</span>
                    </p>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-text-muted mt-5 leading-relaxed">
                Base prices shown; final pricing depends on your business&rsquo;s volume. Prices exclude GST.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
