'use client'

import { Children, Fragment, cloneElement, createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import HangingLogo from '../HangingLogo'
import WhatsAppIcon from '../WhatsAppIcon'
import { HOURLY_PLANS, OUTPUT_EXAMPLES, SLIDES } from '../../data/partnerProgramExplainer'
import { squads, PARTNER_SQUAD_MODE } from '../../data/squads'
import { usePartnerSignupUrl } from '../../lib/usePartnerSignupUrl'
import { partnerWaLink } from '../../lib/partnerWhatsapp'
import VirtualHoursModal from './VirtualHoursModal'
import HeroVideo from './HeroVideo'
import './partner-explainer.css'

const INR = new Intl.NumberFormat('en-IN')
const inr = (n) => `₹${INR.format(n)}`
const pad2 = (n) => String(n).padStart(2, '0')

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
const WORKING_DAYS_A_MONTH = 22

// Squads with a dedicated talent page; every other open squad signs up through
// the general Partner Program form.
const SQUAD_PARTNER_PAGES = {
  'content-creation': '/partner-program/designer-and-video-editor/',
  'accounts-finance': '/partner-program/accountant/',
}

/* ── build steps ────────────────────────────────────────── */

// Presentation mode reveals a slide in steps: elements tagged with <Build at={n}>
// stay hidden until the presenter clicks n times. Page mode renders them as one
// uninterrupted page, so no provider is mounted there.
const BuildContext = createContext(null)

function Build({ at = 1, delay = 0, children }) {
  const build = useContext(BuildContext)
  if (!build) return children

  const child = Children.only(children)
  const hidden = build.step < at

  return cloneElement(child, {
    'data-build': at,
    'data-hidden': hidden ? 'true' : 'false',
    className: `${child.props.className || ''} ppe-build`.trim(),
    style: { ...child.props.style, '--ppe-delay': `${delay}ms` },
  })
}

/* ── icons ──────────────────────────────────────────────── */

const ico = { className: 'ppe-ico', width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' }

function ArrowUpRight() {
  return (
    <svg {...ico}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  )
}

function Chevron({ dir = 'right' }) {
  return (
    <svg {...ico} className="ppe-ico ppe-ico--chev" style={dir === 'left' ? { transform: 'rotate(180deg)' } : undefined}>
      <path d="m9 6 6 6-6 6" />
    </svg>
  )
}

function MonitorIcon() {
  return (
    <svg {...ico} className="ppe-ico" width="12" height="12">
      <rect x="3" y="4" width="18" height="13" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  )
}

function PlayIcon() {
  return (
    <svg {...ico} className="ppe-ico" width="12" height="12">
      <path d="M7 4.5v15l12-7.5z" />
    </svg>
  )
}

function ExpandIcon() {
  return (
    <svg {...ico}>
      <path d="M4 9V4h5M20 15v5h-5M20 9V4h-5M4 15v5h5" />
    </svg>
  )
}

// Icon set for the "what you get / what UpSquad handles" lists.
const HOW_ICON_PATHS = {
  clients: (
    <path d="M17 20h5v-2a3 3 0 0 0-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 0 1 5.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 0 1 9.288 0M15 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" />
  ),
  hours: <path d="M12 8v4l3 3m6-3a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />,
  paid: (
    <>
      <rect x="2.5" y="6" width="19" height="12" rx="2" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M6 12h.01M18 12h.01" />
    </>
  ),
  craft: (
    <path d="M9.663 17h4.673M12 3v1m6.364 1.636-.707.707M21 12h-1M4 12H3m3.343-5.657-.707-.707m2.828 9.9a5 5 0 1 1 7.072 0l-.548.547A3.374 3.374 0 0 0 14 18.469V19a2 2 0 1 1-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
  ),
  unlocked: (
    <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 0 0 4.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 0 1-15.357-2m15.357 2H15" />
  ),
  sales: (
    <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13 5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm-8 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" />
  ),
  marketing: (
    <path d="M11 5.882V19.24a1.76 1.76 0 0 1-3.417.592l-2.147-6.15M18 13a3 3 0 1 0 0-6M5.436 13.683A4.001 4.001 0 0 1 7 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 0 1-1.564-.317z" />
  ),
  support: (
    <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 0 1-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
  ),
  payments: (
    <>
      <rect x="2.5" y="5" width="19" height="14" rx="2" />
      <path d="M2.5 10h19" />
    </>
  ),
  manager: (
    <path d="M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM12 14a7 7 0 0 0-7 7h14a7 7 0 0 0-7-7z" />
  ),
}

function HowIcon({ name }) {
  return (
    <svg {...ico} width="16" height="16">
      {HOW_ICON_PATHS[name] || HOW_ICON_PATHS.clients}
    </svg>
  )
}

/* ── shared bits ────────────────────────────────────────── */

function Kicker({ slide, center = false }) {
  return (
    <p className={`ppe-kicker${center ? ' ppe-kicker--center' : ''}`}>
      {slide.step ? <span className="ppe-kicker-step">{slide.step}</span> : null}
      {slide.step ? <span className="ppe-kicker-line" aria-hidden="true" /> : null}
      {slide.eyebrow}
      {slide.tag ? <span className="ppe-tag">{slide.tag}</span> : null}
    </p>
  )
}

function SlideHeader({ slide, stacked = false }) {
  return (
    <header className={`ppe-head${stacked ? ' ppe-head--stack' : ''}`}>
      <div className="ppe-head-main">
        <Kicker slide={slide} />
        <h2 className="ppe-h2">{slide.title}</h2>
      </div>
      <p className="ppe-lede">{slide.lede}</p>
    </header>
  )
}

function Points({ items, row = false, at }) {
  const list = (
    <ul className={`ppe-points${row ? ' ppe-points--row' : ''}`}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
  return at ? <Build at={at}>{list}</Build> : list
}

/* ── slide bodies ───────────────────────────────────────── */

function Hero({ slide, ctx }) {
  return (
    <div className="ppe-hero">
      <div className="ppe-glow" aria-hidden="true" />
      <div className="ppe-hero-in">
        <p className="ppe-pill">
          <span className="ppe-pill-dot" aria-hidden="true" />
          {slide.eyebrow}
        </p>
        <h1 className="ppe-hero-title">{slide.title}</h1>
        <p className="ppe-hero-lede">{slide.lede}</p>
        <ul className="ppe-hero-meta">
          {slide.meta.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="ppe-entries">
          {slide.entries.map((entry, i) => (
            <Build key={entry.target} at={1} delay={i * 90}>
              <button type="button" className="ppe-entry" onClick={() => ctx.goTo(entry.target)}>
                <span className="ppe-entry-text">
                  <span className="ppe-entry-title">{entry.label}</span>
                  <span className="ppe-entry-hint">{entry.hint}</span>
                </span>
                <ArrowUpRight />
              </button>
            </Build>
          ))}
        </div>
        {slide.video ? <HeroVideo video={slide.video} /> : null}
      </div>
    </div>
  )
}

function Modes({ slide, ctx }) {
  return (
    <>
      <SlideHeader slide={slide} />
      <div className="ppe-modes">
        {slide.cards.map((card, i) => (
          <div className="ppe-mode-col" key={card.id}>
            <Build at={i + 1} delay={0}>
              <article className="ppe-mode">
                <div className="ppe-mode-top">
                  <span className="ppe-mode-idx">{card.index}</span>
                  <span className="ppe-mode-tag">{card.tag}</span>
                </div>
                <h3 className="ppe-mode-title">{card.title}</h3>
                <p className="ppe-mode-desc">{card.desc}</p>
                <ul className="ppe-mode-facts">
                  {card.facts.map((fact) => (
                    <li key={fact}>{fact}</li>
                  ))}
                </ul>
                <div className="ppe-mode-foot">
                  <div className="ppe-mini" aria-hidden="true">
                    {card.mini === 'repeat' ? (
                      <div className="ppe-rep">
                        {['W1', 'W2', 'W3', 'W4'].map((week) => (
                          <span key={week} className="ppe-rep-week">
                            <i />
                            <i />
                            <i />
                            <b>{week}</b>
                          </span>
                        ))}
                      </div>
                    ) : (
                      <div className="ppe-once">
                        <span className="ppe-once-bar" />
                        <span className="ppe-once-line" />
                        <span className="ppe-once-end">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m5 12.5 4.5 4.5L19 7" />
                          </svg>
                        </span>
                      </div>
                    )}
                  </div>
                  <p className="ppe-mini-label">{card.miniLabel}</p>
                </div>
                <button type="button" className="ppe-textlink" onClick={() => ctx.goTo(card.target)}>
                  {card.cta}
                  <ArrowUpRight />
                </button>
              </article>
            </Build>
            {card.id === 'subscription' ? (
              <Build at={slide.cards.length + 1}>
                <div className="ppe-subtypes">
                  <p className="ppe-subtypes-label">{slide.subTypes.label}</p>
                  <div className="ppe-subtypes-grid">
                    {slide.subTypes.items.map((item) => (
                      <button key={item.id} type="button" className="ppe-subtype" onClick={() => ctx.goTo(item.target)}>
                        <span className="ppe-subtype-head">
                          <span className="ppe-subtype-title">{item.title}</span>
                          <ArrowUpRight />
                        </span>
                        <span className="ppe-subtype-desc">{item.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </Build>
            ) : null}
          </div>
        ))}
      </div>
    </>
  )
}

function How({ slide, ctx }) {
  return (
    <>
      <SlideHeader slide={slide} />
      <div className="ppe-how">
        <Build at={1}>
          <div className="ppe-how-col">
            <p className="ppe-how-label">
              <span className="ppe-how-dot" aria-hidden="true" />
              {slide.youGet.label}
            </p>
            <ul className="ppe-how-list">
              {slide.youGet.items.map((item) => (
                <li key={item.title} className="ppe-how-item">
                  <span className="ppe-how-icon ppe-how-icon--get" aria-hidden="true">
                    <HowIcon name={item.icon} />
                  </span>
                  <div className="ppe-how-copy">
                    <h3 className="ppe-how-title">{item.title}</h3>
                    <p className="ppe-how-desc">{item.desc}</p>
                  </div>
                  {item.info ? (
                    <button type="button" className="ppe-how-info" onClick={ctx.openHours}>
                      How it works
                      <ArrowUpRight />
                    </button>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </Build>

        <Build at={2}>
          <div className="ppe-how-col">
            <p className="ppe-how-label">
              <span className="ppe-how-dot ppe-how-dot--muted" aria-hidden="true" />
              {slide.weHandle.label}
            </p>
            <ul className="ppe-how-list">
              {slide.weHandle.items.map((item) => (
                <li key={item.title} className="ppe-how-item">
                  <span className="ppe-how-icon" aria-hidden="true">
                    <HowIcon name={item.icon} />
                  </span>
                  <div className="ppe-how-copy">
                    <h3 className="ppe-how-title">{item.title}</h3>
                    <p className="ppe-how-desc">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Build>
      </div>
    </>
  )
}

function Squads({ slide, ctx }) {
  return (
    <>
      <SlideHeader slide={slide} />
      <Build at={1}>
        <div className="ppe-squads">
          {squads.map((squad) => {
            const open = PARTNER_SQUAD_MODE[squad.id] === 'open'
            const href = open ? SQUAD_PARTNER_PAGES[squad.id] || ctx.signupUrl : null
            const external = href ? /^https?:/i.test(href) : false

            return (
              <article key={squad.id} className="ppe-squad">
                <div className="ppe-squad-top">
                  <span className="ppe-squad-emoji" aria-hidden="true">
                    {squad.emoji}
                  </span>
                  <span className={`ppe-squad-status${open ? ' is-open' : ''}`}>
                    {open ? 'Open' : 'Waitlist'}
                  </span>
                </div>

                <h3 className="ppe-squad-title">
                  {squad.name}
                  {squad.badge ? <span className="ppe-squad-badge">{squad.badge}</span> : null}
                </h3>
                <p className="ppe-squad-desc">{squad.description}</p>

                <ul className="ppe-squad-roles" aria-label={`${squad.name} roles`}>
                  {squad.products.map((product) => (
                    <li key={product.name}>{product.name}</li>
                  ))}
                </ul>

                <div className="ppe-squad-foot">
                  {open ? (
                    external ? (
                      <a className="ppe-squad-link" href={href} target="_blank" rel="noopener noreferrer">
                        Join as a partner
                        <ArrowUpRight />
                      </a>
                    ) : (
                      <Link className="ppe-squad-link" href={href}>
                        Join as a partner
                        <ArrowUpRight />
                      </Link>
                    )
                  ) : (
                    <span className="ppe-squad-wait">Waitlist — create a profile to be considered</span>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </Build>
      <Build at={2}>
        <p className="ppe-note">{slide.note}</p>
      </Build>
    </>
  )
}

function Hourly({ slide, ctx }) {
  const plan = HOURLY_PLANS.find((p) => p.hours === ctx.hours) || HOURLY_PLANS[1]
  const monthlyHours = plan.hours * WORKING_DAYS_A_MONTH

  return (
    <div className="ppe-split">
      <div className="ppe-split-main">
        <SlideHeader slide={slide} stacked />
        <Build at={1} delay={140}>
          <div className="ppe-plans" role="group" aria-label="Working hours per day">
            {HOURLY_PLANS.map((p) => (
              <button
                key={p.hours}
                type="button"
                className="ppe-plan"
                aria-pressed={plan.hours === p.hours}
                onClick={() => ctx.setHours(p.hours)}
              >
                <b>
                  {p.hours} hr{p.hours > 1 ? 's' : ''}
                </b>
                <span>{inr(p.pay)} / mo</span>
              </button>
            ))}
          </div>
        </Build>
        <Points items={slide.points} at={2} />
        <Build at={2} delay={90}>
          <p className="ppe-note">{slide.note}</p>
        </Build>
      </div>

      <div className="ppe-split-side">
        <Build at={1} delay={0}>
          <figure className="ppe-board">
            <div className="ppe-board-head">
              <span className="ppe-board-title">Your week</span>
              <span className="ppe-badge">
                {plan.hours} hr{plan.hours > 1 ? 's' : ''} / day
              </span>
            </div>
            <div
              className="ppe-week"
              key={plan.hours}
              role="img"
              aria-label={`${plan.hours} working hour${plan.hours > 1 ? 's' : ''} reserved on each of five weekdays`}
            >
              {WEEKDAYS.map((day) => (
                <div key={day} className="ppe-day">
                  <span className="ppe-day-name">{day}</span>
                  <div className="ppe-day-col">
                    {Array.from({ length: 8 }).map((_, i) => (
                      <i key={i} className={i < plan.hours ? 'on' : undefined} style={{ '--i': i }} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <dl className="ppe-board-foot">
              <div>
                <dt>Hours a month</dt>
                <dd>≈ {monthlyHours}</dd>
              </div>
              <div>
                <dt>Indicative payout</dt>
                <dd>
                  {inr(plan.pay)}
                  <small>/mo</small>
                </dd>
              </div>
            </dl>
            <p className="ppe-board-note">One client · {plan.name} plan</p>
          </figure>
        </Build>
      </div>
    </div>
  )
}

function Output({ slide, ctx }) {
  const example = OUTPUT_EXAMPLES.find((e) => e.id === ctx.output) || OUTPUT_EXAMPLES[0]

  return (
    <div className="ppe-split">
      <div className="ppe-split-main">
        <SlideHeader slide={slide} stacked />
        <Build at={1} delay={140}>
          <div className="ppe-plans ppe-plans--wrap" role="group" aria-label="Example output scopes">
            {OUTPUT_EXAMPLES.map((e) => (
              <button
                key={e.id}
                type="button"
                className="ppe-plan ppe-plan--pill"
                aria-pressed={e.id === example.id}
                onClick={() => ctx.setOutput(e.id)}
              >
                {e.label}
              </button>
            ))}
          </div>
        </Build>
        <Points items={slide.points} at={2} />
        <Build at={3}>
          <div className="ppe-callout">
            <b>{slide.callout.title}</b>
            <p>{slide.callout.body}</p>
          </div>
        </Build>
        <Build at={3} delay={90}>
          <p className="ppe-note">{slide.note}</p>
        </Build>
      </div>

      <div className="ppe-split-side">
        <Build at={1} delay={0}>
          <figure className="ppe-board">
            <div className="ppe-board-head">
              <span className="ppe-board-title">Output subscription</span>
              <span className="ppe-badge">Fixed monthly</span>
            </div>
            <dl className="ppe-rows" key={example.id}>
              <div>
                <dt>Deliverable</dt>
                <dd>{example.deliverable}</dd>
              </div>
              <div>
                <dt>Frequency</dt>
                <dd>{example.frequency}</dd>
              </div>
              <div>
                <dt>Every month</dt>
                <dd>
                  <b>{example.volume}</b> <span>{example.unit}</span>
                </dd>
              </div>
              <div>
                <dt>Price</dt>
                <dd>Fixed monthly, agreed upfront</dd>
              </div>
            </dl>
            <p className="ppe-board-note">Scope, quantity and price agreed before you start.</p>
          </figure>
        </Build>
      </div>
    </div>
  )
}

function Assignment({ slide }) {
  return (
    <>
      <SlideHeader slide={slide} />
      <div className="ppe-flow">
        {slide.flow.map((step, i) => (
          <Build key={step.n} at={1} delay={i * 90}>
            <div className={`ppe-step${i === slide.flow.length - 1 ? ' ppe-step--end' : ''}`}>
              <span className="ppe-step-node">{step.n}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          </Build>
        ))}
      </div>
      <Build at={2}>
        <div className="ppe-flow-foot">
          <Points items={slide.points} row />
          <p className="ppe-note">{slide.note}</p>
        </div>
      </Build>
    </>
  )
}

function Payments({ slide }) {
  return (
    <div className="ppe-split">
      <div className="ppe-split-main">
        <SlideHeader slide={slide} stacked />
        <Points items={slide.points} at={2} />
      </div>

      <div className="ppe-split-side">
        <Build at={1}>
          <figure className="ppe-board ppe-pay">
            <div className="ppe-board-head">
              <span className="ppe-board-title">Payout cycle</span>
              <span className="ppe-badge">Monthly</span>
            </div>

            <div className="ppe-path" role="img" aria-label="The client pays UpSquad, and UpSquad pays you monthly.">
              {slide.path.map((node, i) => (
                <Fragment key={node.label}>
                  {i > 0 ? <span className="ppe-path-arrow" aria-hidden="true" /> : null}
                  <span className={`ppe-path-chip${i === slide.path.length - 1 ? ' ppe-path-chip--you' : ''}`}>
                    <b>{node.label}</b>
                    <span>{node.hint}</span>
                  </span>
                </Fragment>
              ))}
            </div>

            <div className="ppe-cycle">
              <div className="ppe-cycle-track" aria-hidden="true">
                <span className="ppe-cycle-work" />
                <span className="ppe-cycle-node ppe-cycle-node--start" />
                <span className="ppe-cycle-node ppe-cycle-node--close" />
                <span className="ppe-cycle-node ppe-cycle-node--pay">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m5 12.5 4.5 4.5L19 7" />
                  </svg>
                </span>
              </div>
              <div className="ppe-cycle-labels">
                {slide.cycle.map((point, i) => (
                  <div
                    key={point.label}
                    className={`ppe-cycle-label${i === 1 ? ' ppe-cycle-label--mid' : ''}${i === 2 ? ' ppe-cycle-label--end' : ''}`}
                  >
                    <b>{point.label}</b>
                    <span>{point.caption}</span>
                  </div>
                ))}
              </div>
            </div>

            <p className="ppe-board-note">{slide.note}</p>
          </figure>
        </Build>
      </div>
    </div>
  )
}

function Jobs({ slide }) {
  return (
    <div className="ppe-split">
      <div className="ppe-split-main">
        <SlideHeader slide={slide} stacked />
        <Points items={slide.points} at={2} />
      </div>

      <div className="ppe-split-side">
        <Build at={1}>
          <figure className="ppe-board ppe-fee">
            <div className="ppe-board-head">
              <span className="ppe-board-title">Placement fee</span>
              <span className="ppe-badge">{slide.feeBadge}</span>
            </div>
            <div className="ppe-fee-rows">
              {slide.fees.map((fee) => (
                <div key={fee.label} className="ppe-fee-row">
                  <span className="ppe-fee-label">{fee.label}</span>
                  <b className="ppe-fee-amount">{fee.amount}</b>
                </div>
              ))}
            </div>
            <p className="ppe-fee-note">{slide.feeNote}</p>
            <p className="ppe-board-note">{slide.feeFoot}</p>
          </figure>
        </Build>
      </div>
    </div>
  )
}

function PartTime({ slide }) {
  return (
    <div className="ppe-split">
      <div className="ppe-split-main">
        <SlideHeader slide={slide} stacked />
        <Points items={slide.points} at={2} />
      </div>

      <div className="ppe-split-side">
        <Build at={1}>
          <figure className="ppe-board ppe-pt">
            <div className="ppe-board-head">
              <span className="ppe-board-title">Your day</span>
              <span className="ppe-badge">You choose</span>
            </div>

            <div className="ppe-daytrack" role="img" aria-label="Your job runs through the day; partner hours fit around it.">
              <span className="ppe-daytrack-job">Your job</span>
              <span className="ppe-daytrack-partner">Partner hours</span>
            </div>
            <div className="ppe-daytrack-axis" aria-hidden="true">
              <span>8am</span>
              <span>1pm</span>
              <span>6pm</span>
              <span>11pm</span>
            </div>

            <dl className="ppe-rows">
              {slide.facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>

            <p className="ppe-board-note">{slide.note}</p>
          </figure>
        </Build>
      </div>
    </div>
  )
}

function Join({ slide, ctx }) {
  return (
    <div className="ppe-join">
      <Kicker slide={slide} center />
      <h2 className="ppe-h2 ppe-h2--center">{slide.title}</h2>
      <p className="ppe-lede ppe-lede--center">{slide.lede}</p>
      <Build at={1}>
        <div className="ppe-ctas">
          <a className="ppe-btn ppe-btn--dark" href={ctx.signupUrl} target="_blank" rel="noopener noreferrer">
            Sign up for the Partner Program
            <ArrowUpRight />
          </a>
          {ctx.wa ? (
            <a className="ppe-btn" href={ctx.wa} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="ppe-ico" />
              Message us on WhatsApp
            </a>
          ) : null}
        </div>
      </Build>
      <Build at={2}>
        <ul className="ppe-facts">
          {slide.facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      </Build>
      <Build at={2} delay={90}>
        <p className="ppe-note ppe-note--center">{slide.note}</p>
      </Build>
    </div>
  )
}

function SlideBody({ slide, ctx }) {
  switch (slide.kind) {
    case 'hero':
      return <Hero slide={slide} ctx={ctx} />
    case 'modes':
      return <Modes slide={slide} ctx={ctx} />
    case 'how':
      return <How slide={slide} ctx={ctx} />
    case 'squads':
      return <Squads slide={slide} ctx={ctx} />
    case 'hourly':
      return <Hourly slide={slide} ctx={ctx} />
    case 'output':
      return <Output slide={slide} ctx={ctx} />
    case 'assignment':
      return <Assignment slide={slide} ctx={ctx} />
    case 'payments':
      return <Payments slide={slide} />
    case 'jobs':
      return <Jobs slide={slide} />
    case 'part-time':
      return <PartTime slide={slide} />
    case 'join':
      return <Join slide={slide} ctx={ctx} />
    default:
      return null
  }
}

/* ── page ───────────────────────────────────────────────── */

export default function PartnerProgramExplainer() {
  const [mode, setMode] = useState('page')
  const [active, setActive] = useState(0)
  const [step, setStep] = useState(0)
  const [hours, setHours] = useState(2)
  const [output, setOutput] = useState(OUTPUT_EXAMPLES[0].id)
  const [scrolled, setScrolled] = useState(false)
  const [hoursOpen, setHoursOpen] = useState(false)
  const stageRef = useRef(null)
  const restoreScroll = useRef(null)
  const signupUrl = usePartnerSignupUrl('general')
  const wa = partnerWaLink('general')
  const openHours = useCallback(() => setHoursOpen(true), [])
  const closeHours = useCallback(() => setHoursOpen(false), [])

  const total = SLIDES.length
  const slide = SLIDES[Math.min(active, total - 1)]
  const buildsOf = useCallback((index) => SLIDES[index]?.builds || 0, [])
  const lastStep = buildsOf(active)
  const atEnd = active === total - 1 && step >= lastStep

  /* deck navigation: steps first, then slides */
  const advance = useCallback(() => {
    if (step < buildsOf(active)) {
      setStep(step + 1)
      return
    }
    if (active < total - 1) {
      setActive(active + 1)
      setStep(0)
    }
  }, [active, step, total, buildsOf])

  const retreat = useCallback(() => {
    if (step > 0) {
      setStep(step - 1)
      return
    }
    if (active > 0) {
      setActive(active - 1)
      // Coming back to a slide shows it fully built; press back again to unwind it.
      setStep(buildsOf(active - 1))
    }
  }, [active, step, buildsOf])

  const jumpTo = useCallback(
    (index) => {
      setActive(index)
      setStep(buildsOf(index))
    },
    [buildsOf],
  )

  const goTo = useCallback(
    (id) => {
      const index = SLIDES.findIndex((s) => s.id === id)
      if (index < 0) return
      if (mode === 'present') {
        jumpTo(index)
        return
      }
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    },
    [mode, jumpTo],
  )

  const setView = useCallback(
    (next) => {
      const target = next || (mode === 'present' ? 'page' : 'present')
      if (target === mode) return

      if (target === 'present') {
        const inView = SLIDES.findIndex((s) => {
          const el = document.getElementById(s.id)
          if (!el) return false
          const box = el.getBoundingClientRect()
          return box.top <= 140 && box.bottom > 140
        })
        setActive(inView >= 0 ? inView : active)
        setStep(0)
        setMode('present')
        window.history.replaceState(null, '', '#present')
        return
      }

      restoreScroll.current = SLIDES[active]?.id || null
      setMode('page')
      window.history.replaceState(null, '', window.location.pathname + window.location.search)
    },
    [mode, active],
  )

  // A shared link can open straight into the deck.
  useEffect(() => {
    if (window.location.hash === '#present') setMode('present')
  }, [])

  // Keyboard: P enters the deck, → / Space / click advance, ← steps back, Esc exits.
  useEffect(() => {
    const onKey = (event) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      const key = event.key

      if (mode !== 'present') {
        if (key === 'p' || key === 'P') setView('present')
        return
      }

      switch (key) {
        case 'ArrowRight':
        case 'ArrowDown':
        case 'PageDown':
        case ' ':
          event.preventDefault()
          advance()
          break
        case 'ArrowLeft':
        case 'ArrowUp':
        case 'PageUp':
          event.preventDefault()
          retreat()
          break
        case 'Home':
          event.preventDefault()
          setActive(0)
          setStep(0)
          break
        case 'End':
          event.preventDefault()
          setActive(total - 1)
          setStep(buildsOf(total - 1))
          break
        case 'Escape':
        case 'p':
        case 'P':
          event.preventDefault()
          setView('page')
          break
        default:
          break
      }
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mode, total, setView, advance, retreat, buildsOf])

  // Frosted bar once the page scrolls.
  useEffect(() => {
    if (mode !== 'page') return undefined

    const onScroll = () => setScrolled(window.scrollY > 12)

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [mode])

  // Blurred scroll reveals in page view.
  useEffect(() => {
    if (mode !== 'page') return undefined
    const nodes = Array.from(document.querySelectorAll('.ppe-reveal'))
    if (!nodes.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -6% 0px' },
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [mode])

  // Lock the document while presenting, restore the previous position on exit.
  useEffect(() => {
    document.body.classList.toggle('ppe-presenting', mode === 'present')
    if (mode === 'present' && stageRef.current) stageRef.current.scrollTop = 0

    // The deck unmounts the scrolling page, so the window position collapses
    // to 0. After switching back, jump to the section the deck was showing.
    let timer
    if (mode === 'page' && restoreScroll.current) {
      const id = restoreScroll.current
      restoreScroll.current = null
      timer = setTimeout(() => {
        const el = document.getElementById(id)
        if (!el) return
        const top = el.getBoundingClientRect().top + window.scrollY - 96
        // 'instant' — the site sets `scroll-behavior: smooth` globally, and a
        // smooth scroll here would animate from the top of the page.
        window.scrollTo({ top: Math.max(0, top), behavior: 'instant' })
      }, 60)
    }

    return () => {
      clearTimeout(timer)
      document.body.classList.remove('ppe-presenting')
    }
  }, [mode])

  useEffect(() => {
    if (mode === 'present' && stageRef.current) stageRef.current.scrollTop = 0
  }, [active, mode])

  const toggleFullscreen = () => {
    if (typeof document === 'undefined') return
    if (document.fullscreenElement) document.exitFullscreen?.()
    else document.documentElement.requestFullscreen?.()
  }

  // Clicking the slide advances it, like a deck — but controls inside the slide
  // (plan pickers, links, buttons) keep their own behaviour.
  const onStageClick = (event) => {
    if (event.target.closest('a, button, input, select, textarea, [data-no-advance]')) return
    advance()
  }

  const ctx = { goTo, hours, setHours, output, setOutput, signupUrl, wa, openHours }
  const isPresent = mode === 'present'
  const progress = lastStep === 0 ? 100 : Math.round(((step + 1) / (lastStep + 1)) * 100)
  const hint = atEnd
    ? 'Esc to exit'
    : lastStep === 0 || step >= lastStep
      ? 'Click or → for the next section'
      : 'Click or → to reveal more'

  return (
    <div className="ppe-root" data-mode={mode}>
      <a className="ppe-skip" href="#modes">
        Skip to content
      </a>

      <header className={`ppe-bar${scrolled && !isPresent ? ' is-scrolled' : ''}`}>
        <div className="ppe-bar-in">
          <div className="ppe-brand">
            <HangingLogo />
          </div>

          <div className="ppe-bar-right">
            {!isPresent ? (
              <a className="ppe-btn ppe-btn--dark ppe-btn--sm" href={signupUrl} target="_blank" rel="noopener noreferrer">
                Sign up
              </a>
            ) : null}

            <div className="ppe-toggle" role="group" aria-label="View mode" data-mode={mode}>
              <button
                type="button"
                aria-pressed={!isPresent}
                onClick={() => setView('page')}
                title="Web page view"
              >
                <MonitorIcon />
                Page
              </button>
              <button
                type="button"
                aria-pressed={isPresent}
                onClick={() => setView('present')}
                title="Presentation mode (P)"
              >
                <PlayIcon />
                Present
              </button>
            </div>

            {isPresent ? (
              <button type="button" className="ppe-icon-btn" onClick={toggleFullscreen} aria-label="Toggle fullscreen">
                <ExpandIcon />
              </button>
            ) : null}
          </div>
        </div>
      </header>

      {isPresent ? (
        <>
          <div className="ppe-stage" ref={stageRef} onClick={onStageClick}>
            <BuildContext.Provider value={{ step }}>
              <div className={`ppe-stage-inner ppe-stage-inner--${slide.kind}`} data-step={step} key={slide.id}>
                <SlideBody slide={slide} ctx={ctx} />
              </div>
            </BuildContext.Provider>
          </div>

          <div className="ppe-controls" role="group" aria-label="Slide controls">
            <button
              type="button"
              className="ppe-nav-btn"
              onClick={retreat}
              disabled={active === 0 && step === 0}
              aria-label="Previous"
            >
              <Chevron dir="left" />
            </button>
            <div className="ppe-dots">
              {SLIDES.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  className={`ppe-dot${index === active ? ' on' : ''}`}
                  onClick={() => jumpTo(index)}
                  aria-label={`${index + 1}. ${item.nav || item.title}`}
                  aria-current={index === active ? 'true' : undefined}
                  title={item.nav || item.title}
                  style={index === active ? { background: `linear-gradient(90deg, #0a0a0a ${progress}%, #d8d8d1 ${progress}%)` } : undefined}
                />
              ))}
            </div>
            <button type="button" className="ppe-nav-btn" onClick={advance} disabled={atEnd} aria-label="Next">
              <Chevron />
            </button>
            <span className="ppe-counter" aria-hidden="true">
              {pad2(active + 1)} / {pad2(total)}
            </span>
          </div>

          <p className="ppe-hint" aria-hidden="true">
            {hint}
          </p>
          <p className="ppe-live" aria-live="polite">
            Slide {active + 1} of {total}: {slide.title}
            {lastStep > 0 ? ` — step ${step + 1} of ${lastStep + 1}` : ''}
          </p>
        </>
      ) : (
        <>
          <main className="ppe-page">
            {SLIDES.map((item) => (
              <section key={item.id} id={item.id} className={`ppe-sec ppe-sec--${item.kind}`}>
                <div className="ppe-wrap">
                  <div className="ppe-reveal">
                    <SlideBody slide={item} ctx={ctx} />
                  </div>
                </div>
              </section>
            ))}
          </main>

          <footer className="ppe-foot">
            <div className="ppe-wrap ppe-foot-in">
              <div className="ppe-foot-brand">
                <HangingLogo />
                <p>Partner Program, by UpSquad.</p>
              </div>
              <nav className="ppe-foot-links" aria-label="UpSquad pages">
                <Link href="/partner-program/general/">Partner program</Link>
                <Link href="/customers/">For businesses</Link>
                <Link href="/squadsuite/">SquadSuite</Link>
                <Link href="/contact/">Contact</Link>
              </nav>
            </div>
          </footer>
        </>
      )}

      <VirtualHoursModal open={hoursOpen} onClose={closeHours} />
    </div>
  )
}
