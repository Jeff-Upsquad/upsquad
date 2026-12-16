"use client"
import ScrollReveal from '../ScrollReveal'
import HeroMedia from '../landing/HeroMedia'
import LanguageGate from '../landing/LanguageGate'
import WhatsAppIcon from '../WhatsAppIcon'
import { useLanguageGate } from '../../lib/useLanguageGate'
import { explainerWaLink } from './ExplainerHero'

// Hero for the accountant-subscription explainer page. The idea: instead of a
// generic split hero, show the thing the subscription actually buys — a month
// of accounting, itemised like a statement — next to the promise and price.
// The explainer video rides inside the statement, so a real play affordance is
// never far from the copy.

const FALLBACK_TITLE = 'Your business accounting, on a fixed monthly payment.'
const FALLBACK_DESCRIPTION =
  'A dedicated UpSquad accountant manages your day-to-day books, monthly reports, staff attendance, and payroll — backed by two secondary accountants and a Squad Manager. Plans start from ₹5,000/month.'

const ENROLLMENT_NOTE =
  'UpSquad Select subscriptions open for enrollment periodically, for a limited time. Chat with us to check availability or hear about the next opening.'

const STATEMENT_ROWS = [
  { label: 'Books closed', meta: 'Entries · reconciliations' },
  { label: 'Attendance tracked', meta: 'Staff attendance · leave' },
  { label: 'Payroll run', meta: 'Salaries · payslips' },
  { label: 'Reports sent', meta: 'Monthly summary' },
]

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

const Tick = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 13l4 4L19 7" />
  </svg>
)

const PersonIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
)

function splitTitle(title) {
  const match = title.match(/^(.*?)(\s+on\s+.*)$/i)
  return match ? [match[1], match[2]] : [title, '']
}

export default function LedgerHero({
  slug = 'accountant-subscription-explainer',
  heroTitle,
  heroDescription,
  languages = [],
  defaultLanguageCode = 'en',
  subscriptionHref = '#buy-subscription',
}) {
  const {
    selected,
    selectedCode,
    gateOpen,
    setGateOpen,
    pendingPlay,
    requestPlay,
    onSelectLanguage,
    hasLangChooser,
  } = useLanguageGate({ slug, languages, defaultLanguageCode })

  const previewUrl = selected?.videoUrl || languages.find((l) => l.videoUrl)?.videoUrl
  const [titleHead, titleTail] = splitTitle(heroTitle || FALLBACK_TITLE)

  return (
    <section className="lh-hero" aria-labelledby="lh-title">
      <div className="lh-glow" aria-hidden="true" />
      <div className="lh-dots" aria-hidden="true" />

      <div className="lh-wrap">
        {/* ---------------------------------------------------------- copy */}
        <div className="lh-copy">
          <ScrollReveal>
            <p className="lh-badge">
              <span className="lh-badge-dot" aria-hidden="true" />
              UpSquad Select &middot; Accountants
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.07}>
            <h1 id="lh-title" className="lh-title">
              {/* .lh-mark is the brand marker; box-decoration-clone keeps it
                  behind every wrapped line without covering the descenders. */}
              <span className="lh-mark">{titleHead}</span>
              {titleTail}
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.14}>
            <p className="lh-lede">{heroDescription || FALLBACK_DESCRIPTION}</p>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="lh-ctas">
              <a href={subscriptionHref} className="lh-btn lh-btn-primary">
                Choose your subscription plan
                <Arrow />
              </a>
              <a href={explainerWaLink()} target="_blank" rel="noreferrer" className="lh-btn lh-btn-outline">
                <WhatsAppIcon className="lh-wa" />
                Chat on WhatsApp
              </a>
            </div>

            <a className="lh-suite-link" href="/squadbooks/">
              Accounting suite of apps
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 17L17 7M9 7h8v8" />
              </svg>
            </a>

            <ul className="lh-meta" aria-label="Plan facts">
              <li>From ₹5,000/month</li>
              <li>Flat monthly pricing</li>
              <li>Pause or cancel anytime</li>
            </ul>

            <p className="lh-note">{ENROLLMENT_NOTE}</p>

            {hasLangChooser && (
              <button type="button" className="lh-lang" onClick={() => setGateOpen(true)}>
                Language: {selected.name}
              </button>
            )}
          </ScrollReveal>
        </div>

        {/* ------------------------------------------------------- statement */}
        <div className="lh-stage">
          <ScrollReveal delay={0.18} className="lh-slip-outer">
            <div className="lh-tilt">
              <div className="lh-sheet-back" aria-hidden="true" />

              <article className="lh-slip" aria-label="An example month of accounting work">
                <header className="lh-slip-head">
                  <span>
                    A month, handled <span className="lh-slip-tag">Example</span>
                  </span>
                </header>

                <ul className="lh-rows">
                  {STATEMENT_ROWS.map((row) => (
                    <li key={row.label}>
                      <span className="lh-row-label">
                        {row.label}
                        <em>{row.meta}</em>
                      </span>
                      <span className="lh-row-status" aria-label="Done">
                        <Tick />
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="lh-total">
                  <span>
                    Your cost / month
                    <em>By annual revenue</em>
                  </span>
                  <div className="lh-price-list">
                    <span className="lh-plan-name is-sub">Starter</span>
                    <span className="lh-plan-price is-sub">₹5,000</span>
                    <span className="lh-plan-name">Basic</span>
                    <span className="lh-plan-price">₹10,000</span>
                  </div>
                </div>

                <div className="lh-watch">
                  <div className="lh-watch-head">
                    <span>Explainer video</span>
                    <span>{selected?.name || 'English'}</span>
                  </div>
                  {/* The real HeroMedia player stays in the hero: poster/player
                      when a video is configured, the play-to-choose-language
                      gate when it is not. */}
                  <HeroMedia
                    videoUrl={selected?.videoUrl}
                    previewUrl={previewUrl}
                    autoPlay={pendingPlay}
                    onRequestGate={requestPlay}
                    needsGate={languages.length > 1}
                  />
                </div>

                <footer className="lh-slip-foot">
                  <span>Every hour visible in SquadHub</span>
                  <span className="lh-barcode" aria-hidden="true" />
                </footer>
              </article>
            </div>
          </ScrollReveal>

          <div className="lh-stamp" aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <defs>
                <path id="lh-stamp-path" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
              </defs>
              <text>
                <textPath href="#lh-stamp-path" startOffset="0">
                  HUMAN ACCOUNTANT · INCLUDED · FLAT MONTHLY ·
                </textPath>
              </text>
            </svg>
            <span className="lh-stamp-center">
              <PersonIcon />
            </span>
          </div>
        </div>
      </div>

      <LanguageGate
        open={gateOpen}
        languages={languages}
        selectedCode={selectedCode}
        onSelect={onSelectLanguage}
        onDismiss={() => setGateOpen(false)}
      />
    </section>
  )
}
