'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import {
  APPLICATION_INITIAL,
  APPLICATION_STEPS,
  BASIC_PROFILE,
  CATEGORY_LABELS,
  DASHBOARD_ACTIVITY,
  DEMO_USER,
  INITIAL_JOBS,
  INITIAL_JOB_PROFILES,
  INITIAL_OFFERS,
  INITIAL_OPPORTUNITIES,
  SIGNUP_INTENTS,
  SQUADS,
} from '../../data/squadHireDemo'
import './squadhire-demo.css'

const fmt = (n) => `₹${Number(n).toLocaleString('en-IN')}`

/* ── shared bits ────────────────────────────────────────── */

function Logo({ variant = 'app' }) {
  if (variant === 'signup') {
    return (
      <span className="shd-logo shd-logo--prism">
        <span className="shd-logo-prism-mark" aria-hidden="true">
          <i />
        </span>
        <b className="shd-logo-word">SquadHire</b>
      </span>
    )
  }
  return (
    <span className="shd-logo">
      <span className="shd-logo-mark" aria-hidden="true">
        SH
      </span>
      <span className="shd-logo-text">
        <b>SquadHire</b>
        <span>Powered by UpSquad</span>
      </span>
    </span>
  )
}

function Badge({ tone = 'gray', children }) {
  return <span className={`shd-badge shd-badge--${tone}`}>{children}</span>
}

function Btn({ variant = 'primary', size = 'md', className = '', ...props }) {
  return <button className={`shd-btn shd-btn--${variant} shd-btn--${size} ${className}`.trim()} {...props} />
}

function Field({ label, value, onChange, options, readOnly, type = 'text', hint, placeholder }) {
  return (
    <label className={`shd-field${readOnly ? ' is-readonly' : ''}`}>
      <span className="shd-field-label">{label}</span>
      {options ? (
        <select className="shd-input" value={value} onChange={onChange} disabled={readOnly}>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input className="shd-input" type={type} value={value} onChange={onChange} readOnly={readOnly} placeholder={placeholder} />
      )}
      {hint ? <span className="shd-field-hint">{hint}</span> : null}
    </label>
  )
}

function Card({ title, subtitle, action, children, className = '' }) {
  return (
    <section className={`shd-card ${className}`.trim()}>
      {(title || action) && (
        <header className="shd-card-head">
          <div>
            {title ? <h2 className="shd-card-title">{title}</h2> : null}
            {subtitle ? <p className="shd-card-sub">{subtitle}</p> : null}
          </div>
          {action ? <div className="shd-card-action">{action}</div> : null}
        </header>
      )}
      {children}
    </section>
  )
}

function PageHero({ eyebrow, title, highlight, subtitle, action, glow = 'orange', pill }) {
  return (
    <section className={`shd-hero shd-hero--${glow}`}>
      <div className="shd-hero-in">
        <div className="shd-hero-text">
          <div className="shd-hero-eyebrow">
            <span className="shd-eyebrow-pill">{eyebrow}</span>
            {pill || null}
          </div>
          <h1 className="shd-page-title">
            {title}
            {highlight ? (
              <>
                {' '}
                <span className="shd-hl">{highlight}</span>.
              </>
            ) : null}
          </h1>
          {subtitle ? <p className="shd-page-sub">{subtitle}</p> : null}
        </div>
        {action ? <div className="shd-hero-action">{action}</div> : null}
      </div>
    </section>
  )
}

function Modal({ open, title, onClose, children, footer }) {
  if (!open) return null
  return (
    <div className="shd-modal-backdrop" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <div className="shd-modal" onClick={(event) => event.stopPropagation()}>
        <header className="shd-modal-head">
          <h2>{title}</h2>
          <button type="button" className="shd-modal-x" onClick={onClose} aria-label="Close">
            ×
          </button>
        </header>
        <div className="shd-modal-body">{children}</div>
        {footer ? <footer className="shd-modal-foot">{footer}</footer> : null}
      </div>
    </div>
  )
}

function Icon({ name }) {
  const paths = {
    dashboard: 'M3 12l9-8 9 8v8a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z',
    user: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z',
    briefcase: 'M20 7H4a1 1 0 00-1 1v11a1 1 0 001 1h16a1 1 0 001-1V8a1 1 0 00-1-1zM8 7V5a1 1 0 011-1h6a1 1 0 011 1v2',
    spark: 'M12 3l1.9 5.6 5.6 1.9-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9z',
    mail: 'M4 6h16v12H4zM4 7l8 6 8-6',
    lock: 'M7 11V8a5 5 0 0110 0v3M6 11h12v10H6z',
    arrow: 'M13 7l5 5-5 5M6 12h12',
    users: 'M17 20h5v-2a4 4 0 00-4-4M9 20H2v-2a4 4 0 014-4h2m4-6a4 4 0 11-8 0 4 4 0 018 0z',
    grid: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z',
    chat: 'M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z',
    bell: 'M15 17h5l-1.4-1.4A2 2 0 0118 14.2V11a6 6 0 10-12 0v3.2c0 .5-.2 1-.6 1.4L4 17h11m-6 0a3 3 0 006 0',
    settings: 'M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.7 1.7 0 00.3 1.9l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.9-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1-1.5 1.7 1.7 0 00-1.9.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.9 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1 1.7 1.7 0 00-.3-1.9l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.9.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.9-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.9V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z',
    graduation: 'M22 10L12 5 2 10l10 5 10-5zM6 12v5c0 2 3 3 6 3s6-1 6-3v-5',
    help: 'M12 22a10 10 0 100-20 10 10 0 000 20zM9.1 9a3 3 0 015.8 1c0 2-3 3-3 3M12 17h.01',
    search: 'M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z',
  }
  return (
    <svg className="shd-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name] || paths.spark} />
    </svg>
  )
}

/* ── signup ─────────────────────────────────────────────── */

function Signup({ state, actions }) {
  const { step, intent, categories, primary, error } = state
  const { setIntent, toggleCategory, setPrimary, next, back, skip } = actions
  const [search, setSearch] = useState('')
  const [expanded, setExpanded] = useState(['content-creation'])
  const selected = SQUADS.flatMap((squad) => squad.categories).filter((category) => categories.includes(category.value))
  const query = search.trim().toLowerCase()
  const groups = SQUADS.map((squad) => ({
    squad,
    choices: squad.categories.filter((category) => !query || category.label.toLowerCase().includes(query)),
  })).filter((group) => group.choices.length)

  const title = step === 1 ? 'What are you looking for?' : 'Where do you do your best work?'
  const lede =
    step === 1
      ? 'Tell us what brings you here. We’ll help you find the right opportunities.'
      : 'Search our squads and select every category you’d like to apply for.'

  return (
    <div className="shd-signup">
      <div className="shd-signup-shell">
        <header className="shd-signup-top">
          <Logo variant="signup" />
          <div className="shd-signup-top-right">
            <span className="shd-demo-pill">Demo</span>
            <span className="shd-signup-signin">
              Already a member? <span className="shd-linklike">Sign in</span>
            </span>
          </div>
        </header>

        <ol className="shd-progress" aria-label="Sign-up progress">
          {['Your interests', 'Your squads'].map((label, index) => {
            const number = index + 1
            const state_ = step > number ? ' is-done' : step === number ? ' is-current' : ''
            return (
              <li key={label} className={`shd-progress-item${state_}`}>
                <span className="shd-progress-dot">{step > number ? '✓' : number}</span>
                <span>{label}</span>
                {index === 0 ? <span className="shd-progress-line" aria-hidden="true" /> : null}
              </li>
            )
          })}
        </ol>

        <div className="shd-signup-card">
          <p className="shd-signup-eyebrow">Step {step} of 2 · Join the squad</p>
          <h1 className="shd-signup-title">{title}</h1>
          <p className="shd-signup-lede">{lede}</p>

          {step === 1 && (
            <div className="shd-intents" role="radiogroup" aria-label="What are you looking for?">
              {SIGNUP_INTENTS.map((item) => (
                <label key={item.value} className={`shd-intent${intent === item.value ? ' is-selected' : ''}`}>
                  <span className="shd-intent-index">{item.index}</span>
                  <span className="shd-intent-text">
                    <b>{item.title}</b>
                    <span>{item.description}</span>
                  </span>
                  <input
                    type="radio"
                    name="intent"
                    value={item.value}
                    checked={intent === item.value}
                    onChange={() => setIntent(item.value)}
                  />
                </label>
              ))}
            </div>
          )}

          {step === 2 && (
            <>
              <label className="shd-search">
                <Icon name="search" />
                <input
                  type="search"
                  aria-label="Search categories"
                  placeholder="Search categories…"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </label>

              <div className="shd-squads">
                {groups.map(({ squad, choices }) => {
                  const open = !!query || expanded.includes(squad.id)
                  const count = categories.filter((value) => squad.categories.some((category) => category.value === value)).length
                  return (
                    <section key={squad.id} className="shd-squad">
                      <button
                        type="button"
                        className="shd-squad-head"
                        aria-expanded={open}
                        onClick={() =>
                          setExpanded((current) =>
                            current.includes(squad.id)
                              ? current.filter((value) => value !== squad.id)
                              : [...current, squad.id],
                          )
                        }
                      >
                        <span aria-hidden="true">{squad.emoji}</span>
                        <b>{squad.name}</b>
                        {count > 0 ? <span className="shd-squad-count">{count}</span> : null}
                        <span className="shd-squad-toggle" aria-hidden="true">
                          {open ? '−' : '+'}
                        </span>
                      </button>
                      {open ? (
                        <div className="shd-squad-grid">
                          {choices.map((category) => {
                            const checked = categories.includes(category.value)
                            return (
                              <label key={category.value} className={`shd-check${checked ? ' is-checked' : ''}`}>
                                <input type="checkbox" checked={checked} onChange={() => toggleCategory(category.value)} />
                                {category.label}
                              </label>
                            )
                          })}
                        </div>
                      ) : null}
                    </section>
                  )
                })}
                {groups.length === 0 ? <p className="shd-empty-line">No categories found. Try a different search.</p> : null}
              </div>

              {selected.length > 0 && (
                <div className="shd-selected">
                  <p className="shd-small shd-muted">
                    {selected.length} {selected.length === 1 ? 'category' : 'categories'} selected
                  </p>
                  <div className="shd-chips">
                    {selected.map((category) => (
                      <button key={category.value} type="button" className="shd-chip" onClick={() => toggleCategory(category.value)} aria-label={`Remove ${category.label}`}>
                        {category.label} <span aria-hidden="true">×</span>
                      </button>
                    ))}
                  </div>
                  {selected.length > 1 ? (
                    <div className="shd-primary">
                      <p className="shd-small">
                        <b>Choose your primary category</b>
                      </p>
                      <p className="shd-small shd-muted">
                        We’ll use this category to show you the right sign-up form and start your application. You can
                        complete job profiles for your other categories from Home after signing up.
                      </p>
                      <div className="shd-chips">
                        {selected.map((category) => (
                          <label key={category.value} className={`shd-chip shd-chip--radio${primary === category.value ? ' is-selected' : ''}`}>
                            <input
                              type="radio"
                              name="primary"
                              checked={primary === category.value}
                              onChange={() => setPrimary(category.value)}
                            />
                            {category.label}
                          </label>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <p className="shd-small shd-muted shd-primary-note">
                      {selected[0].label} will be your primary category. We’ll show you its sign-up form next.
                    </p>
                  )}
                </div>
              )}
            </>
          )}

          {error ? (
            <p className="shd-error" role="alert">
              {error}
            </p>
          ) : null}

          <footer className="shd-signup-foot">
            {step > 1 ? (
              <button type="button" className="shd-textbtn" onClick={back}>
                ← Back
              </button>
            ) : (
              <span className="shd-small shd-muted">A little about you. A world of opportunity.</span>
            )}
            <Btn variant="iridescent" onClick={next}>
              {step === 1 ? 'Continue' : 'Continue to sign up'} <span aria-hidden="true">→</span>
            </Btn>
          </footer>
        </div>

        <p className="shd-signup-note">Your next chapter starts with the right squad.</p>
        <button type="button" className="shd-linklike shd-skip" onClick={skip}>
          Skip to the end result →
        </button>
      </div>
    </div>
  )
}

function Application({ state, actions }) {
  const { step, apply, codeSent, intent, categories, primary } = state
  const { setApply, next, back, editSelections, sendCode, finish } = actions
  const categoryLabel = CATEGORY_LABELS[primary] || 'Designer'
  const current = APPLICATION_STEPS[step]
  const intentLabel = SIGNUP_INTENTS.find((item) => item.value === intent)?.title || 'Partner Program'
  const last = step === APPLICATION_STEPS.length - 1
  const set = (key) => (event) => setApply({ [key]: event.target.value })

  return (
    <div className="shd-apply">
      <header className="shd-apply-top">
        <div className="shd-apply-top-in">
          <div>
            <p className="shd-apply-top-title">
              {categoryLabel} application <Badge tone="indigo">Primary category</Badge>
            </p>
            <p className="shd-apply-top-sub">
              {intentLabel} · {categories.length} {categories.length === 1 ? 'category' : 'categories'} selected.
              Complete your other job profiles from Home after approval.
            </p>
          </div>
          <button type="button" className="shd-linklike" onClick={editSelections}>
            Edit selections
          </button>
        </div>
      </header>

      <div className="shd-apply-shell">
        <div className="shd-apply-brand">
          <div className="shd-apply-brand-left">
            <Logo variant="signup" />
            <span className="shd-apply-code">· CR—001</span>
          </div>
          <span className="shd-pill-live">Accepting Applications</span>
        </div>

        <section className="shd-apply-hero">
          <div className="shd-apply-hero-text">
            <span className="shd-apply-track">Talent · Creative Track</span>
            <h1>
              For {categoryLabel} talent <span className="shd-hl">who care about craft.</span>
            </h1>
            <p>
              Tell us who you are, share your work — we’ll match you with Businesses, Brands, and Employers who
              care about craft as much as you do. A few short steps, about three minutes.
            </p>
          </div>
          <dl className="shd-apply-stats">
            <div>
              <dt>6</dt>
              <dd>Steps</dd>
            </div>
            <div>
              <dt>~3m</dt>
              <dd>Time</dd>
            </div>
            <div>
              <dt>{intent === 'partner' ? 'Review' : 'Instant'}</dt>
              <dd>Platform access</dd>
            </div>
            <div>
              <dt className="shd-infinity">∞</dt>
              <dd>Possibilities</dd>
            </div>
          </dl>
        </section>

        <section className="shd-stepper-card">
          <div className="shd-stepper-head">
            <span className="shd-stepper-eyebrow">Your application</span>
            <span className="shd-step-pill">
              Step {step + 1} of {APPLICATION_STEPS.length}
            </span>
          </div>
          <ol className="shd-stepper" aria-label="Application progress">
            {APPLICATION_STEPS.map((item, index) => (
              <li key={item.id} className={index === step ? 'is-current' : index < step ? 'is-done' : ''}>
                {index < APPLICATION_STEPS.length - 1 ? <span className="shd-stepper-line" aria-hidden="true" /> : null}
                <span className="shd-stepper-dot">{index < step ? '✓' : index + 1}</span>
                <span className="shd-stepper-label">{item.title}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="shd-chapter-card">
          <div className="shd-chapter-grid">
            <div className="shd-chapter-rail">
              <p className="shd-chapter-eyebrow">Chapter 0{step + 1}</p>
              <h2>{current.title}</h2>
              <p>{current.description}</p>
            </div>

            <div className="shd-chapter-form">
              {step === 0 && (
                <>
                  <div className="shd-field">
                    <span className="shd-field-label">
                      WhatsApp Number<span className="shd-req">*</span>
                    </span>
                    <div className="shd-phone-row">
                      <select className="shd-input shd-cc" defaultValue="IN +91">
                        <option>IN +91</option>
                        <option>US +1</option>
                        <option>GB +44</option>
                        <option>AE +971</option>
                      </select>
                      <input className="shd-input" value={apply.phone} onChange={set('phone')} placeholder="Phone number" />
                    </div>
                  </div>
                  <Field label="Email *" type="email" value={apply.email} onChange={set('email')} />
                  <div className="shd-verify">
                    <b>Verify your WhatsApp number</b>
                    <p>We’ll send a 6-digit code to your WhatsApp number. Enter it below to continue.</p>
                    <div className="shd-verify-row">
                      <input className="shd-input shd-otp" value={codeSent ? '123456' : ''} placeholder="6-digit code" readOnly />
                      <Btn variant="outline" onClick={sendCode}>
                        {codeSent ? 'Code sent' : 'Send WhatsApp code'}
                      </Btn>
                    </div>
                    {codeSent ? <p className="shd-small shd-muted">Demo code 123456 — pre-filled. No WhatsApp message is sent.</p> : null}
                  </div>
                </>
              )}

              {step === 1 && (
                <>
                  <Field label="Name *" value={apply.name} onChange={set('name')} placeholder="Your full name" />
                  <div className="shd-fields shd-fields--two">
                    <Field label="Age *" type="number" value={apply.age} onChange={set('age')} placeholder="Years" />
                    <Field label="Gender *" value={apply.gender} options={['Female', 'Male', 'Other', 'Prefer not to say']} onChange={set('gender')} />
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <Field
                    label="Country *"
                    value={apply.country}
                    options={['India', 'United States', 'United Kingdom', 'UAE', 'Singapore']}
                    onChange={set('country')}
                  />
                  <div className="shd-fields shd-fields--two">
                    <Field label="State *" value={apply.state} onChange={set('state')} placeholder="Select state" />
                    <Field label="District *" value={apply.district} onChange={set('district')} placeholder="Select district" />
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <label className="shd-field">
                    <span className="shd-field-label">Professional summary *</span>
                    <textarea
                      className="shd-input shd-textarea"
                      rows={4}
                      maxLength={1200}
                      value={apply.summary}
                      onChange={set('summary')}
                      placeholder="Describe your strengths, experience and the outcomes you deliver."
                    />
                  </label>
                  <Field
                    label="Years of Experience *"
                    value={apply.experienceYears}
                    onChange={set('experienceYears')}
                    placeholder="0 if fresher"
                  />
                </>
              )}

              {step === 4 && (
                <Field
                  label="Portfolio Link *"
                  type="url"
                  value={apply.portfolioLink}
                  onChange={set('portfolioLink')}
                  placeholder="https://..."
                  hint="Share public or anonymized work samples. Do not include confidential client documents."
                />
              )}

              {step === 5 && (
                <>
                  <Field label="Password" type="password" value={apply.password} onChange={set('password')} />
                  <Field label="Confirm password" type="password" value={apply.confirm} onChange={set('confirm')} />
                  <label className="shd-terms">
                    <input
                      type="checkbox"
                      checked={apply.terms}
                      onChange={(event) => setApply({ terms: event.target.checked })}
                    />
                    I agree to SquadHire’s terms of service and privacy policy.
                  </label>
                </>
              )}
            </div>
          </div>
        </section>

        <div className="shd-apply-actions">
          <button type="button" className="shd-textbtn" onClick={back} disabled={step === 0}>
            ← Back
          </button>
          <div className="shd-apply-actions-right">
            <button type="button" className="shd-linklike" onClick={finish}>
              Skip to the end result →
            </button>
            <Btn variant="iridescent" onClick={last ? finish : next}>
              {last ? 'Sign up and apply' : 'Continue'} <span aria-hidden="true">→</span>
            </Btn>
          </div>
        </div>
      </div>
    </div>
  )
}

function Outcome({ intent, partnerStatus, onEnter, onApprove, onRestart }) {
  const copy = {
    both: {
      title: 'You’re in — jobs and partner work.',
      body: 'Your profile is created. Jobs is open right now, and your Partner Program access is active. Businesses can start sending you subscriptions, assignments and job offers.',
      rows: [
        ['Basic profile', 'Complete it so businesses see the real you.'],
        ['Job profiles', 'Create a profile for each kind of role you want.'],
        ['Offers', 'Accept, decline or negotiate — all in one place.'],
      ],
    },
    partner: {
      title: 'Application received.',
      body: 'The Partner Program is selective — every profile is reviewed before partner work unlocks. You can complete your basic profile while you wait.',
      rows: [
        ['Partner Program', 'Pending approval — opportunities unlock once approved.'],
        ['Basic profile', 'Fill this in now so nothing waits on you.'],
        ['Jobs', 'Not part of this account. Jobs needs its own selection.'],
      ],
    },
    jobs: {
      title: 'You’re in — Jobs is ready.',
      body: 'Create your first job profile and businesses hiring through SquadHire can find you and send offers. The Partner Program isn’t part of this account.',
      rows: [
        ['Job profiles', 'Make one per role you want to be found for.'],
        ['Offers', 'Businesses send offers; you accept, decline or negotiate.'],
        ['Partner Program', 'Not part of this account — restart to choose it.'],
      ],
    },
  }[intent]

  return (
    <div className="shd-signup">
      <div className="shd-signup-shell">
        <header className="shd-signup-top">
          <Logo />
          <span className="shd-demo-pill">Demo</span>
        </header>

        <div className="shd-outcome-card">
          <span className="shd-outcome-badge" aria-hidden="true">
            ✓
          </span>
          <h1 className="shd-signup-title">{copy.title}</h1>
          <p className="shd-signup-lede">{copy.body}</p>
          <div className="shd-outcome-rows">
            {copy.rows.map(([label, text]) => (
              <div key={label} className="shd-outcome-row">
                <b>{label}</b>
                <span>{text}</span>
              </div>
            ))}
          </div>
          {intent === 'partner' && partnerStatus === 'pending' ? (
            <div className="shd-outcome-note">
              <span>
                <b>Demo control:</b> partner modules stay locked until approval. Approve this profile to see
                the unlocked dashboard.
              </span>
              <Btn variant="outline" size="sm" onClick={onApprove}>
                Simulate approval
              </Btn>
            </div>
          ) : null}
          <div className="shd-outcome-actions">
            <Btn variant="iridescent" onClick={onEnter}>
              Enter your dashboard <span aria-hidden="true">→</span>
            </Btn>
            <button type="button" className="shd-linklike" onClick={onRestart}>
              Start over
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── app screens ────────────────────────────────────────── */

function Dashboard({ user, partnerStatus, jobsEnabled, partnerEnabled, partnerReady, stats, onGo, onApprove }) {
  const tiles = [
    {
      key: 'opportunities',
      to: 'opportunities',
      label: 'Opportunities',
      tint: 'purple',
      count: partnerReady ? stats.opportunities : '—',
      hint: partnerReady ? 'New offers waiting for you' : 'Pending Partner Program approval',
      icon: 'spark',
    },
    {
      key: 'profiles',
      to: 'profiles',
      label: 'Job Profiles',
      tint: 'blue',
      count: stats.profiles,
      hint: stats.profiles === 1 ? '1 way brands can hire you' : `${stats.profiles} ways brands can hire you`,
      icon: 'briefcase',
    },
    {
      key: 'offers',
      to: 'offers',
      label: 'Job Offers',
      tint: 'amber',
      count: stats.newOffers,
      hint: stats.newOffers ? 'Offers waiting on your reply' : 'No offers waiting',
      icon: 'mail',
    },
  ].filter((tile) => (tile.key === 'opportunities' ? partnerEnabled : jobsEnabled))

  const todo = [
    {
      label: 'Basic Profile',
      screen: 'basic',
      status: stats.completion === 100 ? 'Complete' : '3 required sections left',
      pending: stats.completion !== 100,
    },
    ...(jobsEnabled
      ? [
          {
            label: 'Job Profiles',
            screen: 'profiles',
            status: `${stats.profiles} profile${stats.profiles === 1 ? '' : 's'} · ${stats.live} live`,
            pending: false,
          },
        ]
      : []),
    ...(jobsEnabled
      ? [
          {
            label: 'Job Offers',
            screen: 'offers',
            status: stats.newOffers ? `${stats.newOffers} need a reply` : 'All caught up',
            pending: stats.newOffers > 0,
          },
        ]
      : []),
    ...(partnerEnabled
      ? [
          {
            label: 'Partner Program',
            screen: 'opportunities',
            status: partnerReady ? 'Approved' : 'Pending approval',
            pending: !partnerReady,
          },
        ]
      : []),
  ]

  const stages = [
    { label: 'Sign-up', done: true },
    { label: 'Onboarding course', done: true },
    { label: 'Basic profile', done: stats.completion === 100 },
    { label: 'Job profile', done: stats.profiles > 0 },
    { label: 'Portfolio', done: true },
    { label: 'Partner app', done: false },
    { label: 'Webinar', done: false },
  ]

  return (
    <>
      <PageHero
        eyebrow="Talent Workspace"
        pill={<span className="shd-pill-live">Live</span>}
        title="Welcome back,"
        highlight={user.firstName.split(' ')[0]}
        subtitle="Here’s what’s new and what’s left to do."
      />

      <section className="shd-onboard-card">
        <div className="shd-onboard">
          {stages.map((stage, index) => (
            <div key={stage.label} className={`shd-stage${stage.done ? ' is-done' : ''}`}>
              {index < stages.length - 1 ? <span className="shd-stage-line" aria-hidden="true" /> : null}
              <span className="shd-stage-dot">{stage.done ? '✓' : index + 1}</span>
              <span className="shd-stage-label">{stage.label}</span>
            </div>
          ))}
        </div>
      </section>

      {partnerStatus === 'pending' ? (
        <div className="shd-banner shd-banner--amber">
          <div>
            <b>Partner Program · pending approval</b>
            <p>Your application is with our team. Opportunities unlock once you’re approved — you can finish your basic profile meanwhile.</p>
          </div>
          <Btn variant="primary" size="sm" onClick={onApprove}>
            Simulate approval
          </Btn>
        </div>
      ) : null}

      <section className="shd-block">
        <h2 className="shd-block-title">New for you</h2>
        <div className={`shd-tiles${tiles.length < 3 ? ' shd-tiles--two' : ''}`}>
          {tiles.map((tile) => (
            <button key={tile.key} type="button" onClick={() => onGo(tile.to)} className={`shd-tile shd-tint--${tile.tint}`}>
              <span className="shd-tile-top">
                <span className="shd-tile-iconbox">
                  <Icon name={tile.icon} />
                </span>
              </span>
              <span className="shd-tile-count">{tile.count}</span>
              <span className="shd-tile-label">{tile.label}</span>
              <span className="shd-tile-hint">{tile.hint}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="shd-panel">
        <h2 className="shd-panel-title">Your profile</h2>
        <ul className="shd-todo">
          {todo.map((item) => (
            <li key={item.label}>
              <button type="button" onClick={() => onGo(item.screen)}>
                <span className="shd-todo-label">{item.label}</span>
                <span className="shd-todo-status">{item.status}</span>
                {item.pending ? <Badge tone="yellow">Pending</Badge> : null}
                <span className="shd-todo-arrow" aria-hidden="true">
                  ›
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <Card title="Recent activity">
        <ul className="shd-activity">
          {DASHBOARD_ACTIVITY.map((item) => (
            <li key={item.id}>
              <span className={`shd-dot shd-dot--${item.tone}`} aria-hidden="true" />
              <div>
                <p>{item.text}</p>
                <span className="shd-small shd-muted">{item.time}</span>
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </>
  )
}

function BasicProfileScreen({ profile, completion, saved, onChange, onSave }) {
  const sections = BASIC_PROFILE.sections
  const [active, setActive] = useState(0)
  const section = sections[active]
  const done = (index) => saved || index < 6

  const advance = () => {
    if (active < sections.length - 1) setActive(active + 1)
    else onSave()
  }

  return (
    <>
      <PageHero
        eyebrow={`Basic profile · ${completion}% complete`}
        title="Your basic profile"
        subtitle="This is what businesses see first. Every section is editable."
        action={
          <Btn variant="iridescent" onClick={onSave}>
            Save profile
          </Btn>
        }
        glow="purple"
      />

      {saved ? (
        <div className="shd-banner shd-banner--ok">
          <div>
            <b>Profile complete.</b>
            <p>Your basic profile is ready — businesses can see it with every job profile you publish.</p>
          </div>
        </div>
      ) : null}

      <div className="shd-bp">
        <aside className="shd-bp-rail" aria-label="Basic profile sections">
          {sections.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={index === active ? 'is-active' : undefined}
              aria-current={index === active ? 'true' : undefined}
              onClick={() => setActive(index)}
            >
              <span className={`shd-bp-icon${done(index) ? ' is-done' : ''}`}>{done(index) ? '✓' : index + 1}</span>
              <span className="shd-bp-label">{item.title}</span>
              {!done(index) ? <span className="shd-bp-dot" aria-label="Needs completion" /> : null}
            </button>
          ))}
        </aside>

        <div className="shd-bp-form">
          <Card title={section.title} subtitle={section.description}>
            <div className="shd-fields shd-fields--two">
              {section.fields.map((field) => (
                <Field
                  key={field.key}
                  label={field.label}
                  value={profile[section.id]?.[field.key] ?? ''}
                  options={field.options}
                  readOnly={field.readOnly}
                  onChange={(event) => onChange(section.id, field.key, event.target.value)}
                />
              ))}
            </div>
          </Card>

          <div className="shd-bp-foot">
            <span className="shd-small shd-muted">
              Section {active + 1} of {sections.length}
            </span>
            <div>
              {active > 0 ? (
                <Btn variant="ghost" onClick={() => setActive(active - 1)}>
                  ← Back
                </Btn>
              ) : null}
              <Btn onClick={advance}>{active < sections.length - 1 ? 'Save & continue' : 'Save profile'}</Btn>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

const PROFILE_TINTS = ['purple', 'blue', 'amber', 'green']

function JobProfilesScreen({ profiles, onCreate }) {
  const live = profiles.filter((profile) => profile.status === 'live').length
  return (
    <>
      <PageHero
        eyebrow={`${profiles.length} ${profiles.length === 1 ? 'profile' : 'profiles'}${live ? ` · ${live} live` : ''}`}
        title="Your"
        highlight="job profiles"
        subtitle="Each profile is a different way brands can hire you."
        action={
          <Btn variant="iridescent" onClick={onCreate}>
            + Create Profile
          </Btn>
        }
        glow="purple"
      />

      <div className="shd-profile-grid">
        {profiles.map((profile, index) => (
          <article key={profile.id} className="shd-profile">
            <div className={`shd-profile-strip shd-tint--${PROFILE_TINTS[index % PROFILE_TINTS.length]}`}>
              <span className="shd-profile-iconbox" aria-hidden="true">
                <Icon name="briefcase" />
              </span>
              {profile.status === 'live' ? <span className="shd-pill-live shd-profile-live">Live</span> : null}
            </div>
            <div className="shd-profile-body">
              <div className="shd-profile-top">
                <h3>{profile.title}</h3>
                {profile.status !== 'live' ? <Badge tone="yellow">{profile.statusLabel}</Badge> : null}
              </div>
              <p className="shd-small shd-muted">
                {profile.category} · {profile.type}
              </p>
              <p className="shd-profile-summary">{profile.summary}</p>
              <dl className="shd-mini-rows">
                <div>
                  <dt>Experience</dt>
                  <dd>{profile.experience}</dd>
                </div>
                <div>
                  <dt>Expected</dt>
                  <dd>{profile.salary}</dd>
                </div>
              </dl>
              <div className="shd-profile-foot">
                <span className="shd-small shd-muted">{profile.updated}</span>
                <span className="shd-profile-link">View profile →</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  )
}

const OPP_TABS = [
  { key: 'all', label: 'All' },
  { key: 'subscriptions', label: 'Subscriptions' },
  { key: 'assignments', label: 'Assignments' },
  { key: 'bidding', label: 'Bidding' },
  { key: 'responded', label: 'Responded' },
  { key: 'closed', label: 'Closed' },
]


function OpportunitiesScreen({ enabled, partnerStatus, opportunities, onApprove, onOpen }) {
  const [tab, setTab] = useState('all')
  const pending = opportunities.filter((item) => item.status === 'pending')
  const countFor = (key) => {
    if (key === 'all') return pending.length
    if (key === 'subscriptions') return pending.filter((item) => item.type === 'subscription').length
    if (key === 'assignments') return pending.filter((item) => item.type === 'assignment').length
    if (key === 'bidding') return 0
    return opportunities.filter((item) => item.status === key).length
  }
  const visible =
    tab === 'all'
      ? pending
      : tab === 'subscriptions' || tab === 'assignments'
        ? pending.filter((item) => item.type === (tab === 'subscriptions' ? 'subscription' : 'assignment'))
        : tab === 'bidding'
          ? []
          : opportunities.filter((item) => item.status === tab)
  const sectionLabel =
    tab === 'bidding'
      ? 'Your bids'
      : tab === 'responded'
        ? 'Accepted by you'
        : tab === 'closed'
          ? 'Expired, declined or cancelled'
          : `Needs your response · ${visible.length}`

  if (!enabled) {
    return (
      <>
        <PageHero eyebrow="Partner Program" title="Opportunities" subtitle="Subscriptions and assignments, matched to your profile." />
        <div className="shd-locked">
          <span className="shd-locked-icon" aria-hidden="true">
            <Icon name="lock" />
          </span>
          <h2>Partner Program isn’t part of this account</h2>
          <p>You signed up for Jobs only. Opportunities and assignments come with the Partner Program — restart the demo and pick Partner Program or Both to see them.</p>
          <Link href="/partner-program/squadhire-demo/" className="shd-btn shd-btn--primary shd-btn--md">
            Restart the demo
          </Link>
        </div>
      </>
    )
  }

  if (partnerStatus !== 'approved') {
    return (
      <>
        <PageHero eyebrow="Partner Program" title="Opportunities" subtitle="Subscriptions and assignments, matched to your profile." />
        <div className="shd-locked">
          <span className="shd-locked-icon" aria-hidden="true">
            <Icon name="lock" />
          </span>
          <h2>Partner Program pending approval</h2>
          <p>Your application is with our team. Once approved, subscriptions and assignments land here — matched to your categories and your available hours.</p>
          <Btn onClick={onApprove}>Simulate approval (demo)</Btn>
        </div>
      </>
    )
  }

  return (
    <>
      <PageHero
        eyebrow={pending.length ? `${pending.length} pending offer${pending.length === 1 ? '' : 's'}` : 'No pending offers'}
        title=""
        highlight="Opportunities"
        subtitle="Subscription plans and one-off assignments matched to your profile, in one place. Accept, decline or quote on each one."
        glow="orange"
      />

      <div className="shd-tabs" role="tablist" aria-label="Opportunities">
        {OPP_TABS.map((item) => (
          <button
            key={item.key}
            type="button"
            role="tab"
            aria-selected={tab === item.key}
            className={tab === item.key ? 'is-active' : undefined}
            onClick={() => setTab(item.key)}
          >
            {item.label}
            {countFor(item.key) > 0 ? <span className="shd-tab-count">{countFor(item.key)}</span> : null}
          </button>
        ))}
      </div>

      <h2 className="shd-section-label">{sectionLabel}</h2>

      {visible.length === 0 ? (
        <div className="shd-empty">
          <p>Nothing here yet</p>
          <span>New offers and your responses will appear here.</span>
        </div>
      ) : (
        <div className="shd-opp-list">
          {visible.map((item) => {
            const initials = item.brand
              .split(' ')
              .slice(0, 2)
              .map((word) => word[0])
              .join('')
            return (
              <article
                key={item.id}
                className="shd-opp-card is-clickable"
                role="button"
                tabIndex={0}
                onClick={() => onOpen(item)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    onOpen(item)
                  }
                }}
              >
                <div className="shd-opp-body">
                  <div className="shd-opp-head">
                    <span className={`shd-opp-tile shd-tint--${odTintFor(item.brand)}`} aria-hidden="true">
                      {initials}
                    </span>
                    <div className="shd-opp-head-text">
                      <h3>{item.brand}</h3>
                      <div className="shd-opp-badges">
                        <Badge tone="blue">{item.type === 'assignment' ? 'Assignment' : 'Subscription'}</Badge>
                        {item.status === 'responded' ? <Badge tone="green">Accepted</Badge> : null}
                        {item.status === 'closed' ? <Badge tone="gray">Closed</Badge> : null}
                      </div>
                    </div>
                  </div>
                  <p className="shd-opp-sub">
                    {item.title} · {item.plan}
                  </p>
                  <p className="shd-opp-note">{item.note}</p>
                </div>
                <div className="shd-opp-foot">
                  <div>
                    <span className="shd-opp-label">Price</span>
                    <p className="shd-opp-price">{item.priceLabel}</p>
                  </div>
                  {item.status === 'pending' ? (
                    <button
                      type="button"
                      className="shd-opp-cta"
                      onClick={(event) => {
                        event.stopPropagation()
                        onOpen(item)
                      }}
                    >
                      {item.type === 'assignment' ? 'Submit quote' : 'Review offer'}
                      <span aria-hidden="true">↗</span>
                    </button>
                  ) : null}
                </div>
              </article>
            )
          })}
        </div>
      )}
    </>
  )
}

function HowOffersWork({ open, onToggle }) {
  return (
    <div className={`shd-how${open ? ' is-open' : ''}`}>
      <button type="button" className="shd-how-toggle" onClick={onToggle} aria-expanded={open}>
        <span>How job offers work</span>
        <span aria-hidden="true">{open ? '−' : '+'}</span>
      </button>
      {open ? (
        <ol className="shd-how-steps">
          <li>
            <b>A business sends an offer</b>
            <span>The role, the package and the terms — it lands here and in your notifications.</span>
          </li>
          <li>
            <b>You reply</b>
            <span>Accept, decline, or negotiate a different figure on any part of the package.</span>
          </li>
          <li>
            <b>The business responds once</b>
            <span>They can accept your ask, decline it (the original offer stands), or make one final counteroffer.</span>
          </li>
          <li>
            <b>You decide</b>
            <span>Accept or decline the final counteroffer. Every status stays visible on this screen.</span>
          </li>
        </ol>
      ) : null}
    </div>
  )
}

const OFFER_TONE = {
  sent: 'indigo',
  negotiating: 'yellow',
  countered: 'yellow',
  accepted: 'green',
  declined: 'gray',
}

const JOB_TABS = [
  { key: 'new', label: 'New' },
  { key: 'accepted', label: 'Accepted' },
  { key: 'shortlisted', label: 'Shortlisted' },
  { key: 'call_for_interview', label: 'Call for Interview' },
  { key: 'interview', label: 'Interviews' },
  { key: 'selected', label: 'Finalist' },
  { key: 'rejected', label: 'Rejected' },
  { key: 'offer', label: 'Offer' },
  { key: 'hired', label: 'Hired' },
  { key: 'placed', label: 'Placed' },
]

const STAGE_META = {
  new: { label: 'New opening', tone: 'blue' },
  accepted: { label: 'Accepted', tone: 'green' },
  shortlisted: { label: 'Shortlisted', tone: 'green' },
  call_for_interview: { label: 'Call for Interview', tone: 'green' },
  interview: { label: 'Interview', tone: 'green' },
  selected: { label: 'Finalist', tone: 'green' },
  rejected: { label: 'Rejected', tone: 'red' },
  offer: { label: 'Offer', tone: 'yellow' },
  hired: { label: 'Hired', tone: 'green' },
  placed: { label: 'Placed', tone: 'green' },
}

function JobCard({ job, onOpen, onApply, onDecline }) {
  const tint = job.stage === 'new' ? 'blue' : 'green'
  return (
    <article className="shd-job-card">
      <div className={`shd-job-strip shd-tint--${tint}`}>
        <span className="shd-job-icon" aria-hidden="true">
          <Icon name="briefcase" />
        </span>
        <div className="shd-job-strip-text">
          <span className="shd-job-kicker">{job.stage === 'new' ? 'New opening' : 'Job opening'}</span>
          <b>{job.business}</b>
        </div>
        {job.stage !== 'new' ? (
          <Badge tone={STAGE_META[job.stage]?.tone || 'gray'}>{STAGE_META[job.stage]?.label || job.stage}</Badge>
        ) : null}
      </div>
      <div className="shd-job-body">
        <h3>{job.role}</h3>
        <p className="shd-job-meta">{[job.employment, job.workMode, job.location].filter(Boolean).join(' · ')}</p>
        <div className="shd-job-pills">
          <span className="shd-pill-yellow">{job.package}</span>
          <span className="shd-pill-gray">Join by {job.joinBy}</span>
          {job.openings > 1 ? <span className="shd-pill-gray">{job.openings} openings</span> : null}
        </div>
        <p className="shd-job-desc">{job.description}</p>
        <div className="shd-job-foot">
          <button type="button" className="shd-linklike" onClick={() => onOpen(job)}>
            View details
          </button>
          {job.stage === 'new' ? (
            <div className="shd-job-actions">
              <Btn variant="ghost" size="sm" onClick={() => onDecline(job)}>
                Decline
              </Btn>
              <Btn size="sm" onClick={() => onApply(job)}>
                Apply
              </Btn>
            </div>
          ) : null}
        </div>
      </div>
    </article>
  )
}

function JobOpeningsScreen({ offers, jobs, onOpenOffer, onOpenJob, onApplyJob, onDeclineJob, onOpenBasic, howOpen, onToggleHow }) {
  const [tab, setTab] = useState('new')
  const newCount = jobs.filter((job) => job.stage === 'new').length
  const offerCount = offers.filter((offer) => ['sent', 'negotiating', 'countered'].includes(offer.status)).length
  const visibleJobs = jobs.filter((job) => job.stage === tab)
  const countFor = (key) => (key === 'offer' ? offerCount : key === 'new' ? newCount : jobs.filter((job) => job.stage === key).length)

  return (
    <>
      <section className="shd-hero shd-hero--purple">
        <div className="shd-hero-in">
          <div className="shd-hero-text">
            <div className="shd-hero-eyebrow">
              <span className="shd-eyebrow-pill shd-eyebrow-pill--yellow">
                <Icon name="briefcase" />
                {newCount > 0 ? `${newCount} new opening${newCount === 1 ? '' : 's'}` : 'Opportunities'}
              </span>
            </div>
            <h1 className="shd-page-title">Job Openings</h1>
            <p className="shd-page-sub">
              Full-time roles from businesses hiring through UpSquad — apply, interview and get placed, all in one place.
            </p>
          </div>
        </div>
      </section>

      <div className="shd-prefs">
        <div className="shd-prefs-main">
          <h3>Job preferences</h3>
          <p className="shd-small shd-muted">
            Bengaluru, Remote · Full-time, Part-time · ₹45,000/mo expected · 30d notice
          </p>
          <button type="button" className="shd-prefs-optout">
            Opt out of job openings
          </button>
        </div>
        <button type="button" className="shd-btn shd-btn--outline shd-btn--sm" onClick={onOpenBasic}>
          Edit
        </button>
      </div>

      <div className="shd-tabs shd-tabs--pills" role="tablist" aria-label="Job openings">
        {JOB_TABS.map((item) => (
          <button
            key={item.key}
            type="button"
            role="tab"
            aria-selected={tab === item.key}
            className={tab === item.key ? 'is-active' : undefined}
            onClick={() => setTab(item.key)}
          >
            {item.label}
            {countFor(item.key) > 0 ? <span className="shd-tab-count">{countFor(item.key)}</span> : null}
          </button>
        ))}
      </div>

      {tab === 'offer' ? (
        <>
          <HowOffersWork open={howOpen} onToggle={onToggleHow} />
          <h2 className="shd-section-label">Offers · {offers.length}</h2>
          <div className="shd-offers">
            {offers.map((offer) => {
              const headline = offer.package[offer.package.length - 1]
              const open = ['sent', 'negotiating', 'countered'].includes(offer.status)
              return (
                <button
                  key={offer.id}
                  type="button"
                  className={`shd-offer-row${open ? ' is-open' : ''}`}
                  onClick={() => onOpenOffer(offer.id)}
                >
                  <span className="shd-offer-main">
                    <span className="shd-offer-role">{offer.role}</span>
                    <span className="shd-small shd-muted">
                      {offer.business} · {offer.businessNote}
                    </span>
                    <span className="shd-offer-meta">
                      <Badge tone={OFFER_TONE[offer.status] || 'gray'}>{offer.statusLabel}</Badge>
                      <span className="shd-small shd-muted">Received {offer.received}</span>
                    </span>
                  </span>
                  <span className="shd-offer-side">
                    <b>{fmt(headline.amount)}</b>
                    <span className="shd-small shd-muted">/month · {headline.label.toLowerCase()}</span>
                  </span>
                  <span className="shd-offer-arrow" aria-hidden="true">
                    <Icon name="arrow" />
                  </span>
                </button>
              )
            })}
          </div>
        </>
      ) : visibleJobs.length === 0 ? (
        <div className="shd-empty">
          <p>Nothing in {JOB_TABS.find((item) => item.key === tab)?.label} yet</p>
          <span>Roles that reach this stage will appear here.</span>
        </div>
      ) : (
        <div className="shd-job-list">
          {visibleJobs.map((job) => (
            <JobCard key={job.id} job={job} onOpen={onOpenJob} onApply={onApplyJob} onDecline={onDeclineJob} />
          ))}
        </div>
      )}
    </>
  )
}

function JobDetail({ job, offers = [], onOpenOffer, onBack, onApply, onDecline }) {
  const stages = ['Applied', 'Screening', 'Shortlisted', 'Interview invited', 'Interview', 'Finalist', 'Offer', 'Hired', 'Placed']
  const currentIdx = job.stage === 'new' ? -1 : 0
  const offer = offers.find((entry) => entry.role === job.role && entry.business === job.business)

  return (
    <>
      <button type="button" className="shd-back" onClick={onBack}>
        ← Back to job openings
      </button>

      {offer ? (
        <button type="button" className="shd-job-offer" onClick={() => onOpenOffer(offer.id)}>
          <span className="shd-job-offer-top">
            <span className="shd-job-kicker">Job offer</span>
            <Badge tone={OFFER_TONE[offer.status] || 'gray'}>{offer.statusLabel}</Badge>
          </span>
          <b>
            {offer.role} · {offer.business}
          </b>
          <span className="shd-job-offer-amount">
            {fmt(offer.package[offer.package.length - 1].amount)}
            <span>/mo after probation</span>
          </span>
          <span className="shd-linklike">Open offer →</span>
        </button>
      ) : null}

      <section className="shd-card">
        <div className="shd-offer-head-row">
          <div>
            <h1>{job.role}</h1>
            <p>
              {job.business} · {job.location}
            </p>
          </div>
          <div className="shd-job-badges">
            {job.stage !== 'new' ? <Badge tone="green">{STAGE_META[job.stage]?.label || 'Applied'}</Badge> : null}
            <span className="shd-pill-yellow">{job.package}</span>
          </div>
        </div>
        <dl className="shd-offer-meta shd-offer-meta--two">
          <div>
            <dt>Employment type</dt>
            <dd>{job.employment}</dd>
          </div>
          <div>
            <dt>Work mode</dt>
            <dd>{job.workMode}</dd>
          </div>
          <div>
            <dt>Work location</dt>
            <dd>{job.location}</dd>
          </div>
          <div>
            <dt>Expected joining</dt>
            <dd>{job.joinBy}</dd>
          </div>
          <div>
            <dt>Openings</dt>
            <dd>{job.openings}</dd>
          </div>
        </dl>
        {job.stage === 'new' ? (
          <div className="shd-job-detail-actions">
            <Btn variant="ghost" onClick={() => onDecline(job)}>
              Decline
            </Btn>
            <Btn onClick={() => onApply(job)}>Apply</Btn>
          </div>
        ) : null}
      </section>

      <section className="shd-card">
        <h2 className="shd-card-title">About the role</h2>
        <p className="shd-job-desc">{job.description}</p>
      </section>

      <section className="shd-card">
        <h2 className="shd-card-title">Job details</h2>
        <dl className="shd-terms">
          <div>
            <dt>Skills</dt>
            <dd>{job.skills?.join(' · ')}</dd>
          </div>
          <div>
            <dt>Location details</dt>
            <dd>{job.locationDetails}</dd>
          </div>
          <div>
            <dt>Package notes</dt>
            <dd>{job.packageNotes}</dd>
          </div>
        </dl>
      </section>

      <section className="shd-card">
        <h2 className="shd-card-title">About {job.business}</h2>
        <p className="shd-job-desc">{job.about}</p>
        <p className="shd-small shd-muted" style={{ marginTop: 8 }}>
          {job.industry} · {job.location}
        </p>
      </section>

      {job.stage !== 'new' ? (
        <Card title="Your progress" subtitle="Where this application stands right now.">
          <ol className="shd-timeline">
            {stages.map((stage, index) => (
              <li key={stage} className={index < currentIdx ? 'is-done' : index === currentIdx ? 'is-current' : ''}>
                <span className="shd-timeline-dot">{index < currentIdx ? '✓' : index + 1}</span>
                <span>{stage}</span>
              </li>
            ))}
          </ol>
        </Card>
      ) : null}
    </>
  )
}

/* ── opportunity detail ────────────────────────────────────────────────
   Mirrors the real SquadHire talent detail
   (frontend/src/components/subscriptions/TalentOpportunityDetail.tsx and
   SubscriptionCardContent.tsx with hideIdentity + polishedSections):
   tinted header with the Type / Plan facts strip, "Engagement details"
   sub-cards, Payment card, the bordered secondary block, and the Your offer
   rail (sticky on desktop, fixed action bar on phones). */

const OD_TINTS = ['purple', 'blue', 'orange', 'green', 'pink', 'amber']

function odTintFor(seed) {
  let hash = 0
  for (let i = 0; i < seed.length; i += 1) hash = (hash << 5) - hash + seed.charCodeAt(i)
  return OD_TINTS[Math.abs(hash) % OD_TINTS.length]
}

const OD_WEEK = ['mo', 'tu', 'we', 'th', 'fr', 'sa', 'su']

function odWeekIndex(day) {
  const index = OD_WEEK.indexOf(String(day).trim().slice(0, 2).toLowerCase())
  return index === -1 ? OD_WEEK.length : index
}

function odIsWeekend(day) {
  const index = odWeekIndex(day)
  return index === 5 || index === 6
}

function odExpiry(days) {
  const label = new Intl.RelativeTimeFormat('en', { numeric: 'auto' }).format(days, 'day')
  return `Expires ${label}`
}

function OdIcon({ name }) {
  const body = {
    clock: (
      <>
        <circle cx="10" cy="10" r="7" />
        <path strokeLinecap="round" d="M10 6v4l2.5 2" />
      </>
    ),
    clipboard: (
      <>
        <rect x="5" y="4" width="10" height="13" rx="1.5" />
        <path strokeLinecap="round" d="M8 4h4v2H8z M8 9h4 M8 12h4" />
      </>
    ),
    money: (
      <>
        <circle cx="10" cy="10" r="7.5" />
        <path
          strokeLinecap="round"
          d="M10 6v8 M12.5 7.5c-.8-.8-2-1-3-.5-1.2.5-1.2 2 0 2.5l2 .8c1.2.5 1.2 2 0 2.5-1 .5-2.2.3-3-.5"
        />
      </>
    ),
    calendar: (
      <>
        <rect x="3.5" y="5" width="13" height="11" rx="1.5" />
        <path strokeLinecap="round" d="M3.5 9h13 M7 3.5v3 M13 3.5v3" />
      </>
    ),
    briefcase: (
      <>
        <rect x="3" y="6" width="14" height="10" rx="1.5" />
        <path strokeLinecap="round" d="M7.5 6V4.5h5V6 M3 10h14" />
      </>
    ),
    globe: (
      <>
        <circle cx="10" cy="10" r="7.5" />
        <path strokeLinecap="round" d="M2.5 10h15 M10 2.5c2.5 2.5 2.5 12.5 0 15 M10 2.5c-2.5 2.5-2.5 12.5 0 15" />
      </>
    ),
    speech: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 5.5h12a1.5 1.5 0 011.5 1.5v6a1.5 1.5 0 01-1.5 1.5H9l-3 2.5v-2.5H4A1.5 1.5 0 012.5 13V7A1.5 1.5 0 014 5.5z"
      />
    ),
    sparkles: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.5 3.5l1.2 3.3 3.3 1.2-3.3 1.2-1.2 3.3-1.2-3.3L5 8l3.3-1.2 1.2-3.3zM17 13l.8 2.2 2.2.8-2.2.8L17 19l-.8-2.2-2.2-.8 2.2-.8L17 13z"
      />
    ),
    box: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    ),
  }
  return (
    <svg
      viewBox={name === 'box' ? '0 0 24 24' : '0 0 20 20'}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      {body[name]}
    </svg>
  )
}

function OdLabel({ icon, tone, children }) {
  return (
    <p className={`shd-od-label${tone ? ` shd-od-label--${tone}` : ''}`}>
      {icon ? (
        <span className="shd-od-label-icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      {children}
    </p>
  )
}

function OdMatchChip({ label, matched }) {
  return (
    <span
      className={`shd-od-match ${matched ? 'is-in' : 'is-out'}`}
      title={matched ? 'In your profile' : 'Not in your profile'}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
        {matched ? (
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        ) : (
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
        )}
      </svg>
      {label}
    </span>
  )
}

function OdMatchGroup({ label, items }) {
  if (!items || items.length === 0) return null
  return (
    <div className="shd-od-matchgroup">
      <p className="shd-od-group-label">{label}</p>
      <div className="shd-od-chips">
        {items.map((entry) => (
          <OdMatchChip key={entry.label} label={entry.label} matched={entry.matched} />
        ))}
      </div>
    </div>
  )
}

function OpportunityDetailPage({ item, onBack, onAccept, onDecline, onQuote }) {
  const [bidOpen, setBidOpen] = useState(false)
  const [quote, setQuote] = useState('')

  const isAssignment = item.type === 'assignment'
  const pending = item.status === 'pending'
  const tint = odTintFor(item.brand)
  const days = [...(item.workingDays || [])].sort((a, b) => odWeekIndex(a) - odWeekIndex(b))
  const weekdayDays = days.filter((day) => !odIsWeekend(day))
  const weekendDays = days.filter(odIsWeekend)
  const deliverables = item.deliverableItems || []
  const match = item.match || {}
  const countries = match.countries || []
  const regions = match.regions || []
  const languages = match.languages || []
  const hasMatch = countries.length + regions.length + languages.length > 0
  const additional = item.additional || []
  const clientLinks = item.clientLinks || []
  const bidsLeft = item.bidsLeft ?? 3

  const statusBadge =
    item.status === 'responded' ? (
      <Badge tone="green">Accepted</Badge>
    ) : item.status === 'closed' ? (
      <Badge tone="gray">Closed</Badge>
    ) : (
      <Badge tone="yellow">Awaiting your response</Badge>
    )

  const budgetLine = [
    item.assignment?.duration ? `Duration: ${item.assignment.duration}` : '',
    item.assignment?.start ? `Starts ${item.assignment.start}` : '',
    item.assignment?.deadline ? `Due ${item.assignment.deadline}` : '',
  ]
    .filter(Boolean)
    .join('  ·  ')

  const openBid = () => {
    setQuote(item.priceAmount ? String(item.priceAmount) : '')
    setBidOpen(true)
  }

  const submitBid = () => {
    if (!quote.trim()) return
    onQuote(quote)
    setBidOpen(false)
  }

  return (
    <>
      <button type="button" className="shd-back" onClick={onBack}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Back to opportunities
      </button>

      <div className="shd-od">
        <article className="shd-od-card">
          <header className={`shd-od-head shd-od-tint--${tint}`}>
            <span className="shd-od-glow" aria-hidden="true" />
            <div className="shd-od-headrow">
              <span className="shd-od-tile" aria-hidden="true">
                <OdIcon name="box" />
              </span>
              <div className="shd-od-headtext">
                <div className="shd-od-top">
                  <p className="shd-od-type">{item.type}</p>
                  <span className="shd-od-status">{statusBadge}</span>
                </div>
                <h1>{item.brand}</h1>
              </div>
            </div>
            <dl className="shd-od-facts">
              <div>
                <dt>Type</dt>
                <dd>{item.title}</dd>
              </div>
              <div>
                <dt>Plan name</dt>
                <dd>{item.plan || '—'}</dd>
              </div>
            </dl>
          </header>

          <div className="shd-od-body">
            <div className="shd-od-stack">
              <section className="shd-od-sec">
                <OdLabel icon={<OdIcon name="briefcase" />} tone="ink">
                  Engagement details
                </OdLabel>
                <div className="shd-od-sub">
                  {!isAssignment ? (
                    <div className="shd-od-hours">
                      <p className="shd-od-sublabel">
                        <span aria-hidden="true">
                          <OdIcon name="clock" />
                        </span>
                        Work commitment
                      </p>
                      <div className="shd-od-hours-grid">
                        <div className="shd-od-hours-main">
                          <span className="shd-od-k">Daily commitment</span>
                          <span className="shd-od-v-lg">{item.dailyCommitment || item.hours}</span>
                        </div>
                        {item.weeklyTotal || item.monthlyTotal ? (
                          <div className="shd-od-hours-totals">
                            {item.weeklyTotal ? (
                              <div>
                                <span>Weekly total</span>
                                <span>{item.weeklyTotal}</span>
                              </div>
                            ) : null}
                            {item.monthlyTotal ? (
                              <div>
                                <span>Monthly total</span>
                                <span>{item.monthlyTotal}</span>
                              </div>
                            ) : null}
                          </div>
                        ) : null}
                      </div>
                    </div>
                  ) : null}

                  {item.deliverables || deliverables.length ? (
                    <div className="shd-od-deliv">
                      <p className="shd-od-sublabel">
                        <span aria-hidden="true">
                          <OdIcon name="clipboard" />
                        </span>
                        Deliverables
                      </p>
                      {item.deliverables ? <p className="shd-od-deliv-text">{item.deliverables}</p> : null}
                      {deliverables.length ? (
                        <ul className="shd-od-deliv-list">
                          {deliverables.map((entry) => (
                            <li key={entry.label}>
                              <i aria-hidden="true" />
                              <span>
                                <b>{entry.label}</b>
                                {entry.description ? <em>{entry.description}</em> : null}
                              </span>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </section>

              {item.requestQuote || item.priceAmount ? (
                <section className="shd-od-pay">
                  <OdLabel icon={<OdIcon name="money" />} tone="green">
                    {isAssignment ? 'Project budget' : 'Payment'}
                  </OdLabel>
                  <p className="shd-od-price">
                    {item.requestQuote ? 'Request quote' : fmt(item.priceAmount)}
                    {!isAssignment && !item.requestQuote ? <span> /month</span> : null}
                  </p>
                  {item.requestQuote ? (
                    <p className="shd-od-paynote">
                      No fixed price has been set. Submit your monthly quote to express interest.
                    </p>
                  ) : null}
                  {isAssignment && budgetLine ? <p className="shd-od-meta">{budgetLine}</p> : null}
                </section>
              ) : null}

              <div className="shd-od-secondary">
                {!isAssignment && days.length ? (
                  <div>
                    <OdLabel icon={<OdIcon name="calendar" />}>Working days</OdLabel>
                    <div className="shd-od-chips">
                      {weekdayDays.map((day) => (
                        <span key={day} className="shd-od-chip">
                          {day}
                        </span>
                      ))}
                      {weekendDays.length ? (
                        <>
                          {weekdayDays.length ? <span className="shd-od-rule" aria-hidden="true" /> : null}
                          <span className="shd-od-weekend">Weekend</span>
                          {weekendDays.map((day) => (
                            <span key={day} className="shd-od-chip">
                              {day}
                            </span>
                          ))}
                        </>
                      ) : null}
                    </div>
                  </div>
                ) : null}

                {item.businessNature || item.about || clientLinks.length ? (
                  <div>
                    <OdLabel icon={<OdIcon name="briefcase" />}>About the client</OdLabel>
                    <div className="shd-od-about">
                      {item.businessNature ? (
                        <p>
                          <span>Nature of business:</span> <b>{item.businessNature}</b>
                        </p>
                      ) : null}
                      {item.location ? (
                        <p>
                          <span>Location of business:</span> <b>{item.location}</b>
                        </p>
                      ) : null}
                      {item.about ? <p className="shd-od-about-note">{item.about}</p> : null}
                      {clientLinks.length ? (
                        <div className="shd-od-links">
                          {clientLinks.map((link) => (
                            <a
                              key={link.url}
                              className="shd-od-link"
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {link.label} ↗
                            </a>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </div>
                ) : null}

                {hasMatch ? (
                  <div>
                    <OdLabel icon={<OdIcon name="globe" />}>Location &amp; language</OdLabel>
                    <div className="shd-od-matchgroups">
                      <OdMatchGroup label="Country" items={countries} />
                      <OdMatchGroup label="State / region" items={regions} />
                      <OdMatchGroup label="Language" items={languages} />
                    </div>
                  </div>
                ) : null}

                {!hasMatch && item.languages?.length ? (
                  <div>
                    <OdLabel icon={<OdIcon name="speech" />}>
                      {item.languages.length === 1 ? 'Language' : 'Languages'}
                    </OdLabel>
                    <div className="shd-od-chips">
                      {item.languages.map((language) => (
                        <span key={language} className="shd-od-chip shd-od-chip--plain">
                          {language}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}

                {additional.length ? (
                  <div>
                    <div className="shd-od-reqhead">
                      <OdLabel icon={<OdIcon name="sparkles" />}>Additional requirements</OdLabel>
                      <span className="shd-od-optional">Optional</span>
                    </div>
                    <div className="shd-od-matchgroups">
                      {additional.map((group) => (
                        <OdMatchGroup key={group.label} label={group.label} items={group.items} />
                      ))}
                    </div>
                    <p className="shd-od-note">Nice-to-haves from the client — not required to accept this card.</p>
                  </div>
                ) : null}

                {hasMatch || additional.length ? (
                  <div className="shd-od-legend">
                    <span>
                      <i className="is-in" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </i>
                      In your profile
                    </span>
                    <span>
                      <i className="is-out" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
                        </svg>
                      </i>
                      Not in your profile
                    </span>
                  </div>
                ) : null}

                {typeof item.expiresInDays === 'number' ? (
                  <p className="shd-od-expires">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {odExpiry(item.expiresInDays)}
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        </article>

        <aside className="shd-od-rail">
          <div className="shd-od-rail-head">
            <p className="shd-od-rail-eyebrow">Your offer</p>
            <h2>{item.brand}</h2>
            <p className="shd-od-rail-copy">Review the brief and confirm your response.</p>
          </div>
          {pending ? (
            <>
              <p className="shd-od-bids">Bids left on this card: {bidsLeft}/3</p>
              <div className="shd-od-actions">
                <Btn variant="ghost" size="sm" onClick={onDecline}>
                  Decline
                </Btn>
                <Btn variant="outline" size="sm" onClick={openBid}>
                  {isAssignment ? 'Counter-offer' : 'Bid'} ({bidsLeft} left)
                </Btn>
                <Btn size="sm" onClick={onAccept}>
                  Accept
                </Btn>
              </div>
            </>
          ) : (
            <p className="shd-od-rail-copy">This offer has already been responded to or closed.</p>
          )}
        </aside>
      </div>

      <Modal
        open={bidOpen}
        title={isAssignment ? 'Counter the offer' : 'Place your bid'}
        onClose={() => setBidOpen(false)}
        footer={
          <>
            <Btn variant="ghost" size="sm" onClick={() => setBidOpen(false)}>
              Cancel
            </Btn>
            <Btn size="sm" onClick={submitBid} disabled={!quote.trim()}>
              {isAssignment ? 'Send counter-offer' : 'Send bid'}
            </Btn>
          </>
        }
      >
        <p className="shd-small shd-muted shd-modal-lede">
          {isAssignment
            ? 'Name the figure you want for this assignment. The business can accept, decline, or make one final counteroffer.'
            : 'Name your monthly figure for this subscription. The business can accept, decline, or make one final counteroffer.'}
        </p>
        <div className="shd-fields">
          <Field
            label="Your amount (₹)"
            type="number"
            value={quote}
            onChange={(event) => setQuote(event.target.value)}
            placeholder={item.priceAmount ? String(item.priceAmount) : 'e.g. 18000'}
          />
        </div>
      </Modal>
    </>
  )
}

function OfferDetail({ offer, onBack, onNegotiate, onAccept, onDecline, confirm, onConfirm, onCancelConfirm }) {
  const accepted = offer.status === 'accepted'
  const declined = offer.status === 'declined'
  const canNegotiate = offer.status === 'sent' && !offer.finalCounter
  const responded = accepted || declined
  const currency = '₹'

  return (
    <>
      <button type="button" className="shd-back" onClick={onBack}>
        ← Back
      </button>

      <section className="shd-card shd-offer-header">
        <div className="shd-offer-head-row">
          <div>
            <h1>Offer — {offer.role}</h1>
            <p>
              {offer.business} · {offer.businessNote}
            </p>
          </div>
          <Badge tone={OFFER_TONE[offer.status] || 'gray'}>{offer.statusLabel}</Badge>
        </div>
        <dl className="shd-offer-meta">
          <div>
            <dt>Effective</dt>
            <dd>{offer.effective}</dd>
          </div>
          <div>
            <dt>Join by</dt>
            <dd>{offer.joinBy}</dd>
          </div>
          <div>
            <dt>Offer valid till</dt>
            <dd>{offer.validTill}</dd>
          </div>
        </dl>
      </section>

      <section className="shd-card">
        <h2 className="shd-card-title">Compensation</h2>
        <table className="shd-table">
          <thead>
            <tr>
              <th>Component</th>
              <th>Amount</th>
              <th>Cadence</th>
            </tr>
          </thead>
          <tbody>
            {offer.package.map((row) => (
              <tr key={row.key}>
                <td>{row.label}</td>
                <td className="shd-amount">
                  {currency}
                  {Number(row.amount).toLocaleString('en-IN')}
                </td>
                <td>Per month</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {offer.letter?.kind === 'template' && offer.letter.sections.length > 0 ? (
        <section className="shd-card shd-letter">
          {offer.letter.sections.map((section) => (
            <section key={section.key}>
              <h3>{section.title}</h3>
              <p>{section.body}</p>
            </section>
          ))}
          {offer.letter.signatory ? (
            <p className="shd-signature">
              Warm regards,
              <br />
              <strong>{offer.letter.signatory.name}</strong>
              <br />
              {offer.letter.signatory.title}
            </p>
          ) : null}
        </section>
      ) : (
        <section className="shd-card">
          <h2 className="shd-card-title">Offer details</h2>
          <p className="shd-letter-copy">{offer.letter?.description}</p>
        </section>
      )}

      {offer.finalCounter && !responded ? (
        <div className="shd-banner shd-banner--amber">
          <div>
            <b>This is the business’s final counteroffer.</b>
            <p>You can accept or decline it — negotiating again isn’t possible on this offer.</p>
          </div>
        </div>
      ) : null}

      {accepted ? (
        <div className="shd-banner shd-banner--ok">
          <div>
            <b>You accepted this offer.</b>
            <p>The business will share your joining details. Everything below stays on record.</p>
          </div>
        </div>
      ) : null}

      {declined ? (
        <div className="shd-banner shd-banner--muted">
          <div>
            <b>You declined this offer.</b>
            <p>This can’t be undone — the business has been notified.</p>
          </div>
        </div>
      ) : null}

      <div className="shd-actionbar">
        {confirm === 'accept' ? (
          <div className="shd-confirm">
            <p>
              Accept this offer? <span className="shd-muted">This can’t be undone.</span>
            </p>
            <div>
              <Btn variant="ghost" size="sm" onClick={onCancelConfirm}>
                Back
              </Btn>
              <Btn size="sm" onClick={() => onConfirm('accept')}>
                Yes, accept offer
              </Btn>
            </div>
          </div>
        ) : confirm === 'decline' ? (
          <div className="shd-confirm">
            <p>
              Decline this offer? <span className="shd-muted">This can’t be undone.</span>
            </p>
            <div>
              <Btn variant="ghost" size="sm" onClick={onCancelConfirm}>
                Back
              </Btn>
              <Btn variant="danger" size="sm" onClick={() => onConfirm('decline')}>
                Yes, decline offer
              </Btn>
            </div>
          </div>
        ) : responded ? (
          <div className="shd-confirm">
            <p>{accepted ? 'You accepted this offer.' : 'You declined this offer.'}</p>
            <div>
              {accepted ? (
                <Btn variant="ghost" size="sm" onClick={() => onDecline(true)}>
                  Decline instead
                </Btn>
              ) : (
                <Btn variant="ghost" size="sm" onClick={onBack}>
                  Back to offers
                </Btn>
              )}
            </div>
          </div>
        ) : (
          <>
            <p className="shd-small shd-muted">
              {offer.finalCounter
                ? 'Accept or decline the final counteroffer.'
                : offer.status === 'negotiating'
                  ? 'You can accept or decline the current offer while you wait for the business.'
                  : 'Take your time — the offer stays here until you reply.'}
            </p>
            <div className="shd-actionbar-btns">
              {canNegotiate ? (
                <Btn variant="outline" size="sm" onClick={onNegotiate}>
                  Negotiate
                </Btn>
              ) : null}
              <Btn variant="ghost" size="sm" onClick={() => onDecline(true)}>
                Decline
              </Btn>
              <Btn size="sm" onClick={() => onAccept(true)}>
                Accept offer
              </Btn>
            </div>
          </>
        )}
      </div>

      <Card title="Offer activity" subtitle="Every action on this offer, newest last.">
        <ul className="shd-thread">
          {offer.events.map((event) => (
            <li key={event.id}>
              <span className={`shd-thread-dot${event.who === 'You' ? ' is-you' : ''}`} aria-hidden="true" />
              <div>
                <p>
                  <b>{event.who}</b> {event.action}
                </p>
                {event.note ? <p className="shd-thread-note">{event.note}</p> : null}
                <span className="shd-small shd-muted">{event.at}</span>
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </>
  )
}

function ModuleEmpty({ title, subtitle }) {
  return (
    <>
      <PageHero eyebrow="Talent" title={title} subtitle={subtitle} />
      <div className="shd-empty">
        <p>Nothing here yet</p>
        <span>Your {title.toLowerCase()} will appear here.</span>
      </div>
    </>
  )
}

/* ── main demo ──────────────────────────────────────────── */

const DEMO_STORAGE_KEY = 'squadhire-demo-session-v2'

function mergeSavedById(base, saved) {
  if (!Array.isArray(saved)) return base
  return saved.map((item) => {
    const fallback = base.find((entry) => entry.id === item.id)
    return fallback ? { ...fallback, ...item } : item
  })
}

function readDemoSnapshot() {
  if (typeof window === 'undefined') return null
  try {
    // One-time migration from the v1 key so an open session survives the
    // brief-field upgrade; mergeSavedById fills any fields the old snapshot lacked.
    const raw =
      window.sessionStorage.getItem(DEMO_STORAGE_KEY) ||
      window.sessionStorage.getItem('squadhire-demo-session-v1')
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export default function SquadHireDemo() {
  const [ready, setReady] = useState(false)
  const [stage, setStage] = useState('signup') // signup | apply | outcome | app
  const [step, setStep] = useState(1)
  const [intent, setIntent] = useState('both')
  const [categories, setCategories] = useState(['designer'])
  const [primary, setPrimary] = useState('designer')
  const [applyStep, setApplyStep] = useState(0)
  const [apply, setApply] = useState(APPLICATION_INITIAL)
  const [codeSent, setCodeSent] = useState(false)
  const [error, setError] = useState('')
  const [partnerStatus, setPartnerStatus] = useState('approved')
  const [screen, setScreen] = useState('dashboard')
  const [toast, setToast] = useState(null)

  const [profile, setProfile] = useState(() =>
    Object.fromEntries(
      BASIC_PROFILE.sections.map((section) => [
        section.id,
        Object.fromEntries(section.fields.map((field) => [field.key, field.value])),
      ]),
    ),
  )
  const [profileSaved, setProfileSaved] = useState(false)
  const [jobProfiles, setJobProfiles] = useState(INITIAL_JOB_PROFILES)
  const [opportunities, setOpportunities] = useState(INITIAL_OPPORTUNITIES)
  const [offers, setOffers] = useState(() => INITIAL_OFFERS.map((o) => ({ ...o, events: [...o.events] })))
  const [activeOfferId, setActiveOfferId] = useState(null)
  const [activeOpportunityId, setActiveOpportunityId] = useState(null)
  const [jobs, setJobs] = useState(INITIAL_JOBS)
  const [activeJobId, setActiveJobId] = useState(null)
  const [howOpen, setHowOpen] = useState(false)
  const [negotiateOpen, setNegotiateOpen] = useState(false)
  const [createProfileOpen, setCreateProfileOpen] = useState(false)
  const [draft, setDraft] = useState({ after: '', training: '', probation: '', note: '' })
  const [confirmAction, setConfirmAction] = useState(null)

  // Resume exactly where the presenter left off after a refresh: the whole demo
  // state lives in sessionStorage for this tab only (Restart clears it).
  useEffect(() => {
    const saved = readDemoSnapshot()
    if (saved) {
      if (saved.stage) setStage(saved.stage)
      if (saved.step) setStep(saved.step)
      if (saved.intent) setIntent(saved.intent)
      if (Array.isArray(saved.categories)) setCategories(saved.categories)
      if (saved.primary) setPrimary(saved.primary)
      if (typeof saved.applyStep === 'number') setApplyStep(saved.applyStep)
      if (saved.apply) setApply(saved.apply)
      if (typeof saved.codeSent === 'boolean') setCodeSent(saved.codeSent)
      if (saved.partnerStatus) setPartnerStatus(saved.partnerStatus)
      if (saved.screen) setScreen(saved.screen)
      if (saved.profile) setProfile(saved.profile)
      if (typeof saved.profileSaved === 'boolean') setProfileSaved(saved.profileSaved)
      if (Array.isArray(saved.jobProfiles)) setJobProfiles(saved.jobProfiles)
      if (Array.isArray(saved.jobs)) setJobs((current) => mergeSavedById(current, saved.jobs))
      if (saved.activeJobId) setActiveJobId(saved.activeJobId)
      if (Array.isArray(saved.opportunities)) setOpportunities((current) => mergeSavedById(current, saved.opportunities))
      if (Array.isArray(saved.offers)) setOffers((current) => mergeSavedById(current, saved.offers))
      if (saved.activeOfferId) setActiveOfferId(saved.activeOfferId)
      if (saved.activeOpportunityId) setActiveOpportunityId(saved.activeOpportunityId)
    }
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready || typeof window === 'undefined') return
    try {
      window.sessionStorage.removeItem('squadhire-demo-session-v1')
      window.sessionStorage.setItem(
        DEMO_STORAGE_KEY,
        JSON.stringify({
          stage,
          step,
          intent,
          categories,
          primary,
          applyStep,
          apply,
          codeSent,
          partnerStatus,
          screen,
          profile,
          profileSaved,
          jobProfiles,
          jobs,
          opportunities,
          offers,
          activeOfferId,
          activeJobId,
          activeOpportunityId,
        }),
      )
    } catch {
      // Storage can be full or blocked — the demo still works, it just won't resume.
    }
  }, [
    ready,
    stage,
    step,
    intent,
    categories,
    primary,
    applyStep,
    apply,
    codeSent,
    partnerStatus,
    screen,
    profile,
    profileSaved,
    jobProfiles,
    jobs,
    opportunities,
    offers,
    activeOfferId,
    activeJobId,
    activeOpportunityId,
  ])

  const timers = useRef([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])
  const later = useCallback((fn, ms) => {
    const timer = setTimeout(fn, ms)
    timers.current.push(timer)
  }, [])

  const notify = useCallback((message, tone = 'ok') => {
    setToast({ message, tone, id: Date.now() })
  }, [])
  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(null), 3400)
    return () => clearTimeout(timer)
  }, [toast])

  const activeOffer = useMemo(() => offers.find((offer) => offer.id === activeOfferId) || null, [offers, activeOfferId])

  const jobsEnabled = intent !== 'partner'
  const partnerEnabled = intent !== 'jobs'
  const partnerReady = partnerEnabled && partnerStatus === 'approved'
  const completion = profileSaved ? 100 : BASIC_PROFILE.completion
  const newOffers = offers.filter((offer) => ['sent', 'negotiating', 'countered'].includes(offer.status)).length

  const next = () => {
    setError('')
    if (step === 1) {
      setStep(2)
      return
    }
    if (categories.length === 0) {
      setError('Select at least one category to continue.')
      return
    }
    if (categories.length > 1 && !categories.includes(primary)) setPrimary(categories[0])
    setStage('apply')
    setApplyStep(0)
    window.scrollTo({ top: 0 })
  }

  const back = () => {
    setError('')
    setStep(1)
  }

  const editSelections = () => {
    setStage('signup')
    setStep(2)
    window.scrollTo({ top: 0 })
  }

  const sendCode = () => {
    setCodeSent(true)
    notify('Demo code 123456 sent on WhatsApp.')
  }

  const finishApply = () => {
    if (!apply.name.trim()) {
      setApplyStep(1)
      return
    }
    setPartnerStatus(intent === 'both' ? 'approved' : intent === 'partner' ? 'pending' : 'approved')
    setStage('outcome')
    window.scrollTo({ top: 0 })
  }

  const skipToEnd = () => {
    setPartnerStatus(intent === 'both' ? 'approved' : intent === 'partner' ? 'pending' : 'approved')
    setStage('outcome')
    window.scrollTo({ top: 0 })
  }

  const nextApply = () => {
    if (applyStep < APPLICATION_STEPS.length - 1) {
      setApplyStep(applyStep + 1)
      window.scrollTo({ top: 0 })
      return
    }
    finishApply()
  }

  const backApply = () => setApplyStep(Math.max(0, applyStep - 1))

  const enterApp = () => {
    setStage('app')
    setScreen('dashboard')
  }

  const restart = () => {
    if (typeof window !== 'undefined') window.sessionStorage.removeItem(DEMO_STORAGE_KEY)
    timers.current.forEach(clearTimeout)
    timers.current = []
    setStage('signup')
    setStep(1)
    setIntent('both')
    setCategories(['designer'])
    setPrimary('designer')
    setApplyStep(0)
    setApply(APPLICATION_INITIAL)
    setCodeSent(false)
    setPartnerStatus('approved')
    setScreen('dashboard')
    setProfile(
      Object.fromEntries(
        BASIC_PROFILE.sections.map((section) => [
          section.id,
          Object.fromEntries(section.fields.map((field) => [field.key, field.value])),
        ]),
      ),
    )
    setProfileSaved(false)
    setJobProfiles(INITIAL_JOB_PROFILES)
    setOpportunities(INITIAL_OPPORTUNITIES)
    setOffers(INITIAL_OFFERS.map((o) => ({ ...o, events: [...o.events] })))
    setActiveOfferId(null)
    setNegotiateOpen(false)
    setCreateProfileOpen(false)
    setConfirmAction(null)
    setToast(null)
    setHowOpen(false)
    setError('')
  }

  const approve = () => {
    setPartnerStatus('approved')
    notify('Partner Program approved — opportunities are unlocked.')
  }

  const changeField = (sectionId, key, value) =>
    setProfile((current) => ({ ...current, [sectionId]: { ...current[sectionId], [key]: value } }))

  const saveProfile = () => {
    setProfileSaved(true)
    notify('Profile saved — your basic profile is complete.')
  }

  const createProfile = (data) => {
    const id = `jp-${Date.now()}`
    setJobProfiles((current) => [
      {
        id,
        title: data.title || 'Untitled role',
        category: data.category,
        experience: data.experience,
        type: data.type,
        salary: `${fmt(Number(data.salary) || 0)} / month`,
        status: 'submitted',
        statusLabel: 'Under review',
        updated: 'Just submitted',
        summary: data.summary || 'No summary yet.',
      },
      ...current,
    ])
    setCreateProfileOpen(false)
    notify('Job profile submitted — review usually takes under 24 hours.')
  }

  const respondOpportunity = (id, status, message) => {
    setOpportunities((current) =>
      current.map((opportunity) =>
        opportunity.id === id ? { ...opportunity, status } : opportunity,
      ),
    )
    setActiveOpportunityId(null)
    setScreen('opportunities')
    notify(message)
  }

  const openOpportunity = (item) => {
    setActiveOpportunityId(item.id)
    setScreen('opportunity')
    window.scrollTo({ top: 0 })
  }

  const openJob = (job) => {
    setActiveJobId(job.id)
    setScreen('job')
    window.scrollTo({ top: 0 })
  }

  const applyToJob = (job) => {
    setJobs((current) => current.map((entry) => (entry.id === job.id ? { ...entry, stage: 'accepted' } : entry)))
    notify('Application sent — the business can see it.')
  }

  const declineJob = (job) => {
    setJobs((current) => current.map((entry) => (entry.id === job.id ? { ...entry, stage: 'rejected' } : entry)))
    if (activeJobId === job.id) setScreen('offers')
    notify('Opening declined.', 'info')
  }

  const activeOpportunity = useMemo(
    () => opportunities.find((opportunity) => opportunity.id === activeOpportunityId) || null,
    [opportunities, activeOpportunityId],
  )

  const activeJob = useMemo(() => jobs.find((job) => job.id === activeJobId) || null, [jobs, activeJobId])

  const updateOffer = (id, updater) =>
    setOffers((current) => current.map((offer) => (offer.id === id ? updater(offer) : offer)))

  const openOffer = (id) => {
    setActiveOfferId(id)
    setScreen('offer')
    setConfirmAction(null)
    setHowOpen(false)
  }

  const openNegotiate = () => {
    if (!activeOffer) return
    setDraft({
      training: String(activeOffer.package.find((row) => row.key === 'training')?.amount ?? ''),
      probation: String(activeOffer.package.find((row) => row.key === 'probation')?.amount ?? ''),
      after: String(activeOffer.package.find((row) => row.key === 'after')?.amount ?? ''),
      note: '',
    })
    setNegotiateOpen(true)
  }

  const sendCounter = () => {
    if (!activeOffer) return
    const id = activeOffer.id
    const ask = Number(draft.after) || Number(draft.probation) || Number(draft.training)
    if (!ask) {
      notify('Enter at least one amount to negotiate.', 'warn')
      return
    }
    updateOffer(id, (offer) => ({
      ...offer,
      status: 'negotiating',
      statusLabel: 'Negotiating',
      events: [
        ...offer.events,
        {
          id: `ev-${Date.now()}`,
          at: 'Just now',
          who: 'You',
          action: 'requested a negotiation',
          note: `Asked for ${fmt(ask)}/month after probation.${draft.note ? ` “${draft.note}”` : ''}`,
        },
      ],
    }))
    setNegotiateOpen(false)
    notify('Counteroffer sent — the business will reply.')

    const counter = Math.round(ask / 1000) * 1000 - 2000
    later(() => {
      updateOffer(id, (offer) => ({
        ...offer,
        status: 'countered',
        statusLabel: 'Final counteroffer',
        finalCounter: true,
        package: offer.package.map((row) => (row.key === 'after' ? { ...row, amount: counter } : row)),
        events: [
          ...offer.events,
          {
            id: `ev-${Date.now()}-b`,
            at: 'Just now',
            who: 'Business',
            action: 'made a final counteroffer',
            note: `We can meet you at ${fmt(counter)}/month after probation. This is our final offer.`,
          },
        ],
      }))
    }, 2200)
  }

  const respondOffer = (action) => {
    if (!activeOffer) return
    const id = activeOffer.id
    const accepted = action === 'accept'
    updateOffer(id, (offer) => ({
      ...offer,
      status: accepted ? 'accepted' : 'declined',
      statusLabel: accepted ? 'Accepted' : 'Declined',
      events: [
        ...offer.events,
        {
          id: `ev-${Date.now()}-${action}`,
          at: 'Just now',
          who: 'You',
          action: accepted ? 'accepted the offer' : 'declined the offer',
          note: accepted ? 'The business will share your joining details.' : 'The business has been notified.',
        },
      ],
    }))
    setConfirmAction(null)
    notify(accepted ? 'Offer accepted — the business will share joining details.' : 'Offer declined.', accepted ? 'ok' : 'info')
  }

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
    ...(partnerEnabled ? [{ id: 'opportunities', label: 'Opportunities', icon: 'spark', locked: !partnerReady, badge: partnerReady ? 3 : 0 }] : []),
    ...(jobsEnabled ? [{ id: 'offers', label: 'Job Openings', icon: 'briefcase', badge: newOffers }] : []),
    { id: 'basic', label: 'Basic Profile', icon: 'user', groupStart: true },
    ...(jobsEnabled ? [{ id: 'profiles', label: 'Job Profiles', icon: 'briefcase' }] : []),
    { id: 'clients', label: 'My Clients', icon: 'users' },
    { id: 'squadhub', label: 'SquadHub', icon: 'grid', groupStart: true },
    { id: 'chat', label: 'Chatroom', icon: 'chat', groupStart: true },
    { id: 'notifications', label: 'Notifications', icon: 'bell' },
    { id: 'settings', label: 'Settings', icon: 'settings' },
    { id: 'training', label: 'Training Program', icon: 'graduation' },
    { id: 'help', label: 'Help & Support', icon: 'help' },
  ]

  const go = (id) => {
    setScreen(id)
    setActiveOfferId(null)
    setConfirmAction(null)
  }

  const screenLabel = screen === 'offer' ? 'Job Openings' : navItems.find((item) => item.id === screen)?.label ?? 'Dashboard'

  return (
    <div className="shd-root">
      {stage === 'signup' ? (
        <Signup
          state={{ step, intent, categories, primary, error }}
          actions={{
            setIntent,
            toggleCategory: (value) => {
              setCategories((current) => (current.includes(value) ? current.filter((entry) => entry !== value) : [...current, value]))
              setError('')
            },
            setPrimary,
            next,
            back,
            skip: skipToEnd,
          }}
        />
      ) : stage === 'apply' ? (
        <Application
          state={{ step: applyStep, apply, codeSent, intent, categories, primary }}
          actions={{
            setApply: (patch) => setApply((current) => ({ ...current, ...patch })),
            next: nextApply,
            back: backApply,
            editSelections,
            sendCode,
            finish: finishApply,
          }}
        />
      ) : stage === 'outcome' ? (
        <Outcome intent={intent} partnerStatus={partnerStatus} onEnter={enterApp} onApprove={approve} onRestart={restart} />
      ) : (
        <div className="shd-app">
          <header className="shd-topbar">
            <div className="shd-topbar-in">
              <Logo />
              <div className="shd-topbar-right">
                <span className="shd-demo-pill">Demo</span>
                <Link href="/partner-program/explainer/" className="shd-toplink">
                  Partner Program deck
                </Link>
                <span className="shd-avatar" aria-hidden="true">
                  {DEMO_USER.initials}
                </span>
              </div>
            </div>
          </header>

          <div className="shd-shell">
            <aside className="shd-side">
              <nav className="shd-nav" aria-label="SquadHire talent menu">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`shd-nav-item${screen === item.id || (screen === 'offer' && item.id === 'offers') || (screen === 'job' && item.id === 'offers') || (screen === 'opportunity' && item.id === 'opportunities') ? ' is-active' : ''}${item.groupStart ? ' shd-nav-item--group' : ''}`}
                    onClick={() => go(item.id)}
                  >
                    <Icon name={item.icon} />
                    <span className="shd-nav-label">{item.label}</span>
                    {item.locked ? <Icon name="lock" /> : null}
                    {item.badge ? <span className="shd-nav-badge">{item.badge}</span> : null}
                  </button>
                ))}
              </nav>
              <div className="shd-side-foot">
                <div className="shd-side-user">
                  <b>{apply.name}</b>
                  <span>{apply.email}</span>
                </div>
                <button type="button" className="shd-side-restart" onClick={restart}>
                  <Icon name="arrow" />
                  Restart demo
                </button>
              </div>
            </aside>

            <main className="shd-main">
              <div className="shd-content">
                {screen === 'dashboard' && (
                  <Dashboard
                    user={DEMO_USER}
                    partnerStatus={partnerStatus}
                    jobsEnabled={jobsEnabled}
                    partnerEnabled={partnerEnabled}
                    partnerReady={partnerReady}
                    stats={{
                      completion,
                      profiles: jobProfiles.length,
                      live: jobProfiles.filter((profile) => profile.status === 'live').length,
                      opportunities: opportunities.filter((o) => o.status === 'new').length,
                      newOffers,
                    }}
                    onGo={go}
                    onApprove={approve}
                  />
                )}

                {screen === 'basic' && (
                  <BasicProfileScreen profile={profile} completion={completion} saved={profileSaved} onChange={changeField} onSave={saveProfile} />
                )}

                {screen === 'profiles' && (
                  <JobProfilesScreen profiles={jobProfiles} onCreate={() => setCreateProfileOpen(true)} />
                )}

                {(screen === 'opportunities' || (screen === 'opportunity' && !activeOpportunity)) && (
                  <OpportunitiesScreen
                    enabled={partnerEnabled}
                    partnerStatus={partnerStatus}
                    opportunities={opportunities}
                    onApprove={approve}
                    onOpen={openOpportunity}
                  />
                )}

                {(screen === 'offers' || (screen === 'job' && !activeJob)) && (
                  <JobOpeningsScreen
                    offers={offers}
                    jobs={jobs}
                    onOpenOffer={openOffer}
                    onOpenJob={openJob}
                    onApplyJob={applyToJob}
                    onDeclineJob={declineJob}
                    onOpenBasic={() => go('basic')}
                    howOpen={howOpen}
                    onToggleHow={() => setHowOpen((current) => !current)}
                  />
                )}

                {screen === 'clients' && (
                  <ModuleEmpty title="My Clients" subtitle="The subscription clients assigned to you." />
                )}
                {screen === 'squadhub' && (
                  <ModuleEmpty title="SquadHub" subtitle="Your work management space for tasks and files." />
                )}
                {screen === 'chat' && (
                  <ModuleEmpty title="Chatroom" subtitle="Conversations with businesses and your Squad Manager." />
                )}
                {screen === 'notifications' && (
                  <ModuleEmpty title="Notifications" subtitle="Updates about offers, profiles and payments." />
                )}
                {screen === 'settings' && (
                  <ModuleEmpty title="Settings" subtitle="Account and notification preferences." />
                )}
                {screen === 'training' && (
                  <ModuleEmpty title="Training Program" subtitle="Your onboarding course and partner modules." />
                )}
                {screen === 'help' && (
                  <ModuleEmpty title="Help & Support" subtitle="Questions about the Partner Program or Jobs." />
                )}

                {screen === 'job' && activeJob && (
                  <JobDetail
                    job={activeJob}
                    offers={offers}
                    onOpenOffer={openOffer}
                    onBack={() => setScreen('offers')}
                    onApply={applyToJob}
                    onDecline={declineJob}
                  />
                )}

                {screen === 'opportunity' && activeOpportunity && (
                  <OpportunityDetailPage
                    item={activeOpportunity}
                    onBack={() => setScreen('opportunities')}
                    onAccept={() => respondOpportunity(activeOpportunity.id, 'responded', 'Accepted — the business can see it.')}
                    onDecline={() => respondOpportunity(activeOpportunity.id, 'closed', 'Declined — it moved to Closed.')}
                    onQuote={(amount) =>
                      respondOpportunity(
                        activeOpportunity.id,
                        'responded',
                        amount ? `Quote sent: ₹${Number(amount).toLocaleString('en-IN')}` : 'Quote sent — the business can see it.',
                      )
                    }
                  />
                )}

                {screen === 'offer' && activeOffer && (
                  <OfferDetail
                    offer={activeOffer}
                    onBack={() => go('offers')}
                    onNegotiate={openNegotiate}
                    onAccept={(ask) => (ask ? setConfirmAction('accept') : respondOffer('accept'))}
                    onDecline={() => setConfirmAction('decline')}
                    confirm={confirmAction}
                    onConfirm={respondOffer}
                    onCancelConfirm={() => setConfirmAction(null)}
                  />
                )}
              </div>
            </main>
          </div>
        </div>
      )}


      <Modal
        open={negotiateOpen}
        title="Negotiate the offer"
        onClose={() => setNegotiateOpen(false)}
        footer={
          <>
            <Btn variant="ghost" size="sm" onClick={() => setNegotiateOpen(false)}>
              Cancel
            </Btn>
            <Btn size="sm" onClick={sendCounter}>
              Send counteroffer
            </Btn>
          </>
        }
      >
        <p className="shd-small shd-muted shd-modal-lede">
          Ask for a different figure on any part of the package. The business can accept, decline (the original
          offer stands), or make one final counteroffer.
        </p>
        <div className="shd-fields">
          <Field label="Training (per month)" type="number" value={draft.training} onChange={(event) => setDraft({ ...draft, training: event.target.value })} />
          <Field label="Probation (per month)" type="number" value={draft.probation} onChange={(event) => setDraft({ ...draft, probation: event.target.value })} />
          <Field label="After probation (per month)" type="number" value={draft.after} onChange={(event) => setDraft({ ...draft, after: event.target.value })} />
          <label className="shd-field">
            <span className="shd-field-label">Note (optional)</span>
            <textarea
              className="shd-input shd-textarea"
              rows={3}
              value={draft.note}
              onChange={(event) => setDraft({ ...draft, note: event.target.value })}
              placeholder="Any context for your ask…"
            />
          </label>
        </div>
      </Modal>

      <CreateProfileModal open={createProfileOpen} categories={categories} onClose={() => setCreateProfileOpen(false)} onCreate={createProfile} />

      {toast ? (
        <div className={`shd-toast shd-toast--${toast.tone}`} role="status" key={toast.id}>
          {toast.message}
        </div>
      ) : null}
    </div>
  )
}

function CreateProfileModal({ open, categories, onClose, onCreate }) {
  const options = (categories.length ? categories : ['designer']).map((value) => CATEGORY_LABELS[value] || value)
  const [form, setForm] = useState({
    title: '',
    category: options[0],
    experience: '2–3 years',
    type: 'Remote · Full-time',
    salary: '45000',
    summary: '',
  })

  useEffect(() => {
    if (open) {
      setForm({ title: '', category: options[0], experience: '2–3 years', type: 'Remote · Full-time', salary: '45000', summary: '' })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  return (
    <Modal
      open={open}
      title="New job profile"
      onClose={onClose}
      footer={
        <>
          <Btn variant="ghost" size="sm" onClick={onClose}>
            Cancel
          </Btn>
          <Btn size="sm" onClick={() => onCreate(form)} disabled={!form.title.trim()}>
            Submit job profile
          </Btn>
        </>
      }
    >
      <p className="shd-small shd-muted shd-modal-lede">
        One profile per role. Businesses search these and send offers to the ones that fit.
      </p>
      <div className="shd-fields">
        <Field label="Role title" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} hint="e.g. Graphic Designer, Video Editor" />
        <Field label="Category" value={form.category} options={options} onChange={(event) => setForm({ ...form, category: event.target.value })} />
        <Field label="Experience" value={form.experience} options={['0–2 years', '2–3 years', '3–5 years', '5+ years']} onChange={(event) => setForm({ ...form, experience: event.target.value })} />
        <Field label="Work type" value={form.type} options={['Remote · Full-time', 'Remote · Part-time', 'Hybrid · Full-time', 'Office · Full-time']} onChange={(event) => setForm({ ...form, type: event.target.value })} />
        <Field label="Expected salary (₹ / month)" type="number" value={form.salary} onChange={(event) => setForm({ ...form, salary: event.target.value })} />
        <label className="shd-field">
          <span className="shd-field-label">Short summary</span>
          <textarea
            className="shd-input shd-textarea"
            rows={3}
            value={form.summary}
            onChange={(event) => setForm({ ...form, summary: event.target.value })}
            placeholder="What you do best in this role…"
          />
        </label>
      </div>
    </Modal>
  )
}
