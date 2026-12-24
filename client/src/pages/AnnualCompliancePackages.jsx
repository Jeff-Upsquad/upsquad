"use client"
import { useEffect } from 'react'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { EntityPicker, QuoteItems, QuoteSheet } from '../components/annual-packages/QuoteBuilder'
import { customerWaLink, rupees, useQuote } from '../components/annual-packages/quote'
import {
  COMPARISON,
  ENTITIES,
  FAQS,
  PACKAGE_YEAR,
  RULES_CHECKED,
  getEntity,
  startingTotal,
} from '../data/annualPackages'

export default function AnnualCompliancePackages() {
  const quote = useQuote()
  const { entity, entityId, isOn } = quote

  // ?type=llp opens the page on that package, so sales can share a direct link.
  useEffect(() => {
    const type = new URLSearchParams(window.location.search).get('type')
    if (getEntity(type)) quote.selectEntity(type)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const selectEntity = (id) => {
    quote.selectEntity(id)
    const url = new URL(window.location.href)
    url.searchParams.set('type', id)
    window.history.replaceState(window.history.state, '', url)
  }

  const href = customerWaLink(quote)
  const work = entity.work.filter((g) => isOn(g.needs))
  const calendar = entity.calendar.filter((c) => isOn(c.needs))

  return (
    <div className="ap-root">
      <section className="ap-hero" aria-labelledby="ap-title">
        <div className="ap-wrap">
          <div className="ap-hero-grid">
            <div>
              <h1 id="ap-title">
                A year of compliance, in <mark>one payment.</mark>
              </h1>
              <p className="ap-lede">
                Pick your business type, tick what you need and see the price for the full year.
              </p>
            </div>
            <div>
              <EntityPicker
                name="ap-entity-hero"
                label="How is your business registered?"
                value={entityId}
                onChange={selectEntity}
              />
              <p className="ap-summary" aria-live="polite">{entity.summary}</p>
            </div>
          </div>

          <div className="ap-builder">
            <QuoteItems quote={quote} />
            <div className="ap-builder-side">
              <QuoteSheet quote={quote}>
                <a className="ap-btn ap-btn-primary" href={href} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="ap-wa" />
                  Send this quote on WhatsApp
                </a>
              </QuoteSheet>
            </div>
          </div>
        </div>
      </section>

      {work.length > 0 && (
      <section className="ap-section" aria-labelledby="ap-work-title">
        <div className="ap-wrap">
          <h2 id="ap-work-title">What we do for your {entity.noun}</h2>
          <div className="ap-work">
            {work.map((group) => (
              <div key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {calendar.length > 0 && (
      <section className="ap-section ap-alt" aria-labelledby="ap-cal-title">
        <div className="ap-wrap ap-cal-grid">
          <div>
            <h2 id="ap-cal-title">Your deadlines for {PACKAGE_YEAR}</h2>
            <p className="ap-sub">
              Some filings fall after the year closes on 31 March 2027. They’re still part of this
              year’s package.
            </p>
            <p className="ap-fine">
              Dates checked {RULES_CHECKED}. The government can extend or change them. Businesses on
              quarterly GST filing follow different GST dates.
            </p>
          </div>
          <ol className="ap-cal">
            {calendar.map((c) => (
              <li key={c.title}>
                <span className="ap-cal-date">
                  {c.date}
                  {c.every && <em>{c.every}</em>}
                </span>
                <span className="ap-cal-what">
                  <strong>{c.title}</strong>
                  {c.note && <span>{c.note}</span>}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>
      )}

      <section className="ap-section" aria-labelledby="ap-compare-title">
        <div className="ap-wrap">
          <h2 id="ap-compare-title">What each business type has to file</h2>
          <div className="ap-table-scroll" tabIndex={0} role="region" aria-labelledby="ap-compare-title">
            <table className="ap-table">
              <thead>
                <tr>
                  <td />
                  {ENTITIES.map((e) => (
                    <th key={e.id} scope="col" className={e.id === entityId ? 'is-active' : undefined}>
                      {e.short}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    {row.values.map((v, i) => (
                      <td key={ENTITIES[i].id} className={ENTITIES[i].id === entityId ? 'is-active' : undefined}>
                        {v || <span className="ap-none">Not needed</span>}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr className="ap-table-price">
                  <th scope="row">Annual package</th>
                  {ENTITIES.map((e) => (
                    <td key={e.id} className={e.id === entityId ? 'is-active' : undefined}>
                      {rupees(startingTotal(e))}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
          <p className="ap-fine">
            Package prices include GST returns, an Accounts Subscription for up to 10 transactions a month, and DIR-3
            KYC for two people where it applies. The LLP price is without an audit.
          </p>
        </div>
      </section>

      <section className="ap-section ap-alt" aria-labelledby="ap-faq-title">
        <div className="ap-wrap ap-faq-grid">
          <h2 id="ap-faq-title">Before you buy</h2>
          <div className="ap-faqs">
            {FAQS.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>
                  {f.a}
                  {f.link && <> <a href={f.link.href}>{f.link.label}</a></>}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="ap-close" aria-labelledby="ap-close-title">
        <div className="ap-wrap">
          <h2 id="ap-close-title">Send us your business type. We’ll confirm the price and what’s due next.</h2>
          <EntityPicker
            name="ap-entity-close"
            label="Business type"
            value={entityId}
            onChange={selectEntity}
          />
          <a className="ap-btn ap-btn-accent" href={href} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className="ap-wa" />
            Chat on WhatsApp
          </a>
        </div>
      </section>
    </div>
  )
}
