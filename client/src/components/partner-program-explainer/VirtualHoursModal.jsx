'use client'

import { useEffect, useRef } from 'react'

/* ── timeline scale (9 AM → 11 PM) ─────────────────────────
   One shared scale so every bar in the infographic lines up.
   pct() maps a 24h hour onto 0–100% of the track. */
const DAY_START = 9
const DAY_END = 23
const SPAN = DAY_END - DAY_START
const pct = (h) => ((h - DAY_START) / SPAN) * 100

// Axis ticks — the edge ones anchor to the track ends so labels never run off
// the track or collide on a narrow (mobile) viewport.
const TICKS = [
  { h: 9, label: '9 AM', anchor: 'start' },
  { h: 15, label: '3 PM' },
  { h: 18, label: '6 PM' },
  { h: 23, label: '11 PM', anchor: 'end' },
]

// Example windows a partner might choose — full-time or part-time.
const WINDOWS = [
  { tag: 'Full day', start: 10, end: 18, range: '10 AM – 6 PM' },
  { tag: 'Part-time', start: 14, end: 17, range: '2 PM – 5 PM' },
  { tag: 'Evenings', start: 18, end: 22, range: '6 PM – 10 PM' },
]

// Capacity options — a fixed daily commitment. fill drives the bar height.
const CAPACITY = [
  { hrs: '1', label: 'hr / day', fill: 22 },
  { hrs: '5', label: 'hrs / day', fill: 52 },
  { hrs: '8', label: 'hrs / day', fill: 80 },
  { hrs: '10', label: 'hrs / day', fill: 100 },
]

// Common windows clients ask for — used for the matching visual.
const CLIENT_WINDOWS = ['10 AM – 6 PM', '3 PM – 6 PM', '6 PM – 10 PM']

function StepBadge({ n }) {
  return <span className="ppe-vh-step">{n}</span>
}

function ClockIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 8v4l3 3m6-3a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 18 18 6M6 6l12 12" />
    </svg>
  )
}

/* ── component ─────────────────────────────────────────── */

export default function VirtualHoursModal({ open, onClose }) {
  const panelRef = useRef(null)
  const previouslyFocused = useRef(null)

  useEffect(() => {
    if (!open) return undefined

    previouslyFocused.current = document.activeElement
    const panel = panelRef.current
    const focusables = panel?.querySelectorAll('button, a[href]')
    focusables?.[0]?.focus()

    // Lock background scroll while the popup is up.
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (event) => {
      // The deck listens for arrows, space and Escape on window. Keep it still
      // while the popup owns the keyboard.
      event.stopPropagation()

      if (event.key === 'Escape') {
        event.preventDefault()
        onClose?.()
        return
      }

      if (event.key === 'Tab' && focusables && focusables.length > 0) {
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      const prev = previouslyFocused.current
      if (prev && typeof prev.focus === 'function') prev.focus()
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="ppe-modal"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose?.()
      }}
    >
      <div
        className="ppe-modal-panel"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="ppe-hours-title"
      >
        <header className="ppe-modal-head">
          <span className="ppe-modal-icon" aria-hidden="true">
            <ClockIcon size={20} />
          </span>
          <div className="ppe-modal-heading">
            <p className="ppe-modal-kicker">How it works</p>
            <h2 className="ppe-modal-title" id="ppe-hours-title">
              Virtual office hours
            </h2>
          </div>
          <button type="button" className="ppe-modal-close" onClick={onClose} aria-label="Close">
            <CloseIcon />
          </button>
        </header>

        <div className="ppe-modal-body">
          <p className="ppe-modal-lede">
            Set your own online hours based on your capacity, then get matched with clients who want
            those exact hours. You stay reachable during your window — nothing more.
          </p>

          {/* ── Step 1 — capacity ───────────────────────── */}
          <section className="ppe-vh">
            <div className="ppe-vh-head">
              <StepBadge n="1" />
              <h3 className="ppe-vh-title">Pick a daily commitment</h3>
            </div>
            <div className="ppe-vh-card">
              <div className="ppe-vh-capacity" role="img" aria-label="Daily commitments from 1 to 10 hours">
                {CAPACITY.map((c) => (
                  <div key={c.hrs} className="ppe-vh-cap">
                    <span className="ppe-vh-cap-val">
                      {c.hrs}
                      <i>h</i>
                    </span>
                    <span className="ppe-vh-cap-track">
                      <span className="ppe-vh-cap-bar" style={{ height: `${c.fill}%` }} />
                    </span>
                    <span className="ppe-vh-cap-label">{c.label}</span>
                  </div>
                ))}
              </div>
              <p className="ppe-vh-note">
                Choose a fixed number of hours per day — <b>1, 5, 8, or 10</b> — that matches the
                capacity you can give.
              </p>
            </div>
          </section>

          {/* ── Step 2 — window ─────────────────────────── */}
          <section className="ppe-vh">
            <div className="ppe-vh-head">
              <StepBadge n="2" />
              <h3 className="ppe-vh-title">Set your timing window</h3>
            </div>
            <div className="ppe-vh-card">
              <div className="ppe-vh-windows">
                {WINDOWS.map((w) => (
                  <div key={w.tag} className="ppe-vh-window">
                    <span className="ppe-vh-window-label">{w.tag}</span>
                    <div className="ppe-vh-track">
                      <span
                        className="ppe-vh-bar"
                        style={{ left: `${pct(w.start)}%`, width: `${pct(w.end) - pct(w.start)}%` }}
                      >
                        <b>{w.range}</b>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="ppe-vh-axis">
                <span />
                <div className="ppe-vh-axis-in">
                  {TICKS.map((t) => {
                    const anchor =
                      t.anchor === 'start'
                        ? 'is-start'
                        : t.anchor === 'end'
                          ? 'is-end'
                          : 'is-mid'
                    return (
                      <span
                        key={t.h}
                        className={`ppe-vh-tick ${anchor}`}
                        style={{ left: `${pct(t.h)}%` }}
                      >
                        {t.label}
                      </span>
                    )
                  })}
                </div>
              </div>
              <p className="ppe-vh-note">
                Choose the window you’ll be online — full-time or part-time, your call. These are
                just examples.
              </p>
            </div>
          </section>

          {/* ── Step 3 — matching ───────────────────────── */}
          <section className="ppe-vh">
            <div className="ppe-vh-head">
              <StepBadge n="3" />
              <h3 className="ppe-vh-title">Get matched with clients</h3>
            </div>
            <div className="ppe-vh-card">
              <div className="ppe-vh-match">
                <div className="ppe-vh-match-row">
                  <span className="ppe-vh-match-name">You</span>
                  <div className="ppe-vh-track">
                    <span
                      className="ppe-vh-bar"
                      style={{ left: `${pct(18)}%`, width: `${pct(22) - pct(18)}%` }}
                    />
                  </div>
                </div>
                <div className="ppe-vh-match-row">
                  <span className="ppe-vh-match-name">Client</span>
                  <div className="ppe-vh-track">
                    <span
                      className="ppe-vh-bar ppe-vh-bar--client"
                      style={{ left: `${pct(18)}%`, width: `${pct(22) - pct(18)}%` }}
                    />
                  </div>
                </div>
              </div>

              <p className="ppe-vh-match-tag">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m5 12.5 4.5 4.5L19 7" />
                </svg>
                Hours overlap → matched
              </p>

              <p className="ppe-vh-note">
                Clients pick their preferred hours too. We pair you with the ones whose window fits
                yours. Common client windows:
              </p>
              <ul className="ppe-vh-chips">
                {CLIENT_WINDOWS.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* ── Online callout ──────────────────────────── */}
          <div className="ppe-vh-callout">
            <span className="ppe-vh-callout-icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 0 1-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </span>
            <div>
              <h4 className="ppe-vh-callout-title">Stay online during your hours</h4>
              <p className="ppe-vh-callout-text">
                Within your window, be available for communication and client meetings. That’s the
                only thing you owe the clock.
              </p>
            </div>
          </div>

          {/* ── Two rules ───────────────────────────────── */}
          <section className="ppe-vh">
            <p className="ppe-modal-kicker">Good to know</p>
            <div className="ppe-vh-rules">
              <div className="ppe-vh-rule">
                <span className="ppe-vh-rule-icon" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z" />
                  </svg>
                </span>
                <h4 className="ppe-vh-rule-title">Change once every 30 days</h4>
                <p className="ppe-vh-rule-text">
                  Need different hours? You can update your virtual office hours once every 30 days.
                </p>
              </div>
              <div className="ppe-vh-rule">
                <span className="ppe-vh-rule-icon" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
                  </svg>
                </span>
                <h4 className="ppe-vh-rule-title">Check in to get seen</h4>
                <p className="ppe-vh-rule-text">
                  Check in on our software during your hours and clients are notified you’re online
                  and ready.
                </p>
              </div>
            </div>
          </section>
        </div>

        <footer className="ppe-modal-foot">
          <button type="button" className="ppe-btn ppe-btn--dark" onClick={onClose}>
            Got it
          </button>
        </footer>
      </div>
    </div>
  )
}
