'use client'

import { useEffect, useRef, useState } from 'react'

const contact = (message) => `https://wa.me/919995266385?text=${encodeURIComponent(message)}`

const talkUrl = contact(
  'Hi UpSquad, I’d like help choosing the right SquadSuite app for my business.',
)

/* ------------------------------------------------------------------ icons */

const ICONS = {
  hub: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="2" />
      <rect x="14" y="3" width="7" height="7" rx="2" />
      <rect x="3" y="14" width="7" height="7" rx="2" />
      <path d="M17.5 14v7M14 17.5h7" />
    </>
  ),
  books: (
    <>
      <path d="M12 5c-3-2-6-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1Z" />
      <path d="M12 5v15" />
      <path d="M6 8h3M6 12h3M15 8h3M15 12h3" />
    </>
  ),
  payroll: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="3" />
      <path d="M7 3v4M17 3v4M3 11h18" />
      <path d="m9 16 3 2 5-4" />
    </>
  ),
  home: (
    <>
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <path d="M9 22V12h6v10" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    </>
  ),
  layers: (
    <>
      <path d="m12 2 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5" />
      <path d="m3 17 9 5 9-5" />
    </>
  ),
  invoice: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M8 13h8M8 17h5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  check: (
    <>
      <path d="M22 11.1V12a10 10 0 1 1-5.9-9.1" />
      <path d="m9 11 3 3L22 4" />
    </>
  ),
  arrow: (
    <>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </>
  ),
  right: (
    <>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </>
  ),
  panel: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M9 3v18" />
    </>
  ),
  spark: (
    <>
      <path d="M12 3l1.9 5.5 5.6 1.9-5.6 1.9L12 18l-1.9-5.7L4.5 10.4l5.6-1.9Z" />
      <path d="M19 17.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7Z" />
    </>
  ),
}

function Ico({ name, size = 18, className = '' }) {
  return (
    <svg
      className={`sq-ico${className ? ` ${className}` : ''}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  )
}

/* ------------------------------------------------------------------- data */

const APPS = [
  {
    id: 'hub',
    name: 'SquadHub',
    icon: 'hub',
    kind: 'Projects & communication',
    headline: 'Give your team a place to get things done.',
    description:
      'Bring conversations, projects and tasks into a shared workspace. Keep the discussion close to the work, so everyone knows what happens next.',
    features: ['Team conversations', 'Projects & tasks', 'Shared workspaces'],
    url: 'https://app.squadhub.in',
    cta: 'Explore SquadHub',
    external: true,
  },
  {
    id: 'books',
    name: 'SquadBooks',
    icon: 'books',
    kind: 'Accounting & finance',
    headline: 'Make room for a clearer financial picture.',
    description:
      'Give your business a dedicated home for accounting. Keep invoices, financial records and reports organized, with access for the people who look after your books.',
    features: ['Invoices & records', 'Financial reports', 'Organization access'],
    url: '/squadbooks/',
    cta: 'Explore SquadBooks',
    external: false,
  },
  {
    id: 'payroll',
    name: 'Squad Payroll',
    icon: 'payroll',
    kind: 'Attendance & payroll',
    headline: 'Take the busywork out of payday.',
    description:
      'Manage attendance, prepare monthly salaries and generate payslips. Choose the offline or cloud option that fits the way your business works.',
    features: ['Attendance tracking', 'Salary calculations', 'Payslips'],
    url: 'https://squadpayroll.upsquadconnect.com',
    cta: 'Explore Squad Payroll',
    external: true,
  },
]

// Floating cards in the pinned scene. Positions live in the CSS.
const SCENE_APPS = [
  { id: 'hub', short: 'SquadHub', kind: 'Projects & tasks', icon: 'hub' },
  { id: 'books', short: 'SquadBooks', kind: 'Accounting & records', icon: 'books' },
  { id: 'payroll', short: 'Squad Payroll', kind: 'Attendance & payslips', icon: 'payroll' },
]

const CAPTIONS = [
  {
    n: '01',
    short: 'The suite',
    title: 'One family of everyday apps',
    body: 'SquadHub, SquadBooks and Squad Payroll share the same idea: fewer loose ends, more room to run your business.',
  },
  {
    n: '02',
    short: 'SquadHub',
    title: 'Where the work happens',
    body: 'Conversations, projects and tasks live beside the people doing the work.',
  },
  {
    n: '03',
    short: 'SquadBooks',
    title: 'Where the numbers live',
    body: 'Invoices, records and reports stay together, with access for the people who look after your books.',
  },
  {
    n: '04',
    short: 'Squad Payroll',
    title: 'Where payday gets simpler',
    body: 'Attendance becomes salaries, and salaries become payslips — without the month-end scramble.',
  },
]

const GROWTH = [
  { stage: 'Start here, perhaps', title: 'A simpler payday', app: 'Payroll', icon: 'payroll' },
  { stage: 'When the time is right', title: 'A home for your books', app: 'Books', icon: 'books' },
  { stage: 'As your team grows', title: 'More room to collaborate', app: 'Hub', icon: 'hub' },
]

const ROADMAP = [
  ['A familiar way in', 'A shared sign-in experience across your apps.'],
  ['The right business, every time', 'A simpler way to move between businesses and their tools.'],
  ['Less entering things twice', 'Connections between work, payroll and accounting.'],
]

const FAQS = [
  [
    'Do I need all three apps?',
    'No. Start with the app that meets your business needs. You can explore the others whenever they become useful.',
  ],
  [
    'Is SquadSuite a single subscription?',
    'This page brings the apps together so you can find the right tool. Each product has its own plans and access. Contact us for help choosing options for your business.',
  ],
  [
    'Are the apps already connected?',
    'Each app works independently today. Shared sign-in and workflows between products are planned; they are not included as existing suite-wide features.',
  ],
  [
    'Can I use this for more than one business?',
    'Tell us which businesses and apps you need. Multi-business access differs by product, and we can help you choose the right setup. A shared business switcher across the suite is planned.',
  ],
  [
    'Does Payroll work offline?',
    'Squad Payroll has offline and cloud options. Visit the product page to compare them and choose the setup that suits your team.',
  ],
]

/* -------------------------------------------------------------- fragments */

function TypeLabel({ text }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = text
      return
    }
    let i = 0
    let timer
    const start = () => {
      timer = window.setInterval(() => {
        i += 1
        el.textContent = text.slice(0, i)
        if (i >= text.length) window.clearInterval(timer)
      }, 26)
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          io.disconnect()
          start()
        }
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      window.clearInterval(timer)
    }
  }, [text])

  return (
    <span className="sq-eyebrow" aria-label={text}>
      <span ref={ref} aria-hidden="true" />
      <span className="sq-caret" aria-hidden="true" />
    </span>
  )
}

function BrandMark({ isStatic = false }) {
  const tapRef = useRef(null)
  const onPointerDown = (e) => {
    if (isStatic || (e && (e.button !== 0 || e.ctrlKey || e.metaKey))) return
    const el = tapRef.current
    if (!el) return
    el.classList.remove('is-tapped')
    void el.offsetWidth
    el.classList.add('is-tapped')
  }

  return (
    <a
      href="/"
      aria-label="UpSquad home"
      onPointerDown={onPointerDown}
      className={`sq-brand${isStatic ? ' is-static' : ''}`}
    >
      <span className="logo-drop sq-brand-drop">
        <span
          ref={tapRef}
          className="logo-tap sq-brand-tap"
          onAnimationEnd={(e) => {
            if (e.animationName === 'tapSwing') tapRef.current?.classList.remove('is-tapped')
          }}
        >
          <span className="logo-sway sq-brand-sway">
            {isStatic ? null : (
              <svg className="sq-brand-threads" aria-hidden="true">
                <line x1="50%" y1="0" x2="13%" y2="100%" />
                <line x1="50%" y1="0" x2="87%" y2="100%" />
              </svg>
            )}
            <span className="sq-brand-board">
              UpSquad
              <i className="sq-brand-dot" aria-hidden="true" />
            </span>
          </span>
        </span>
      </span>
    </a>
  )
}

/* ------------------------------------------------------------- app window */

function AppWindow({ innerRef }) {
  const stats = [
    { icon: 'hub', value: '3 apps', label: 'One family' },
    { icon: 'books', value: '₹12,81,000', label: 'Receivables' },
    { icon: 'payroll', value: '12 payslips', label: 'Ready to review' },
  ]
  const bars = [
    ['Hub', 72],
    ['Books', 58],
    ['Payroll', 90],
  ]
  const actions = [
    ['Plan the launch', 'SquadHub · 3 open tasks', 'hub'],
    ['Send INV-025', 'SquadBooks · due this week', 'invoice'],
    ['Review June payroll', 'Squad Payroll · 12 payslips', 'payroll'],
  ]

  return (
    <div
      className="sq-win-wrap"
      ref={innerRef}
      role="img"
      aria-label="Illustration of a SquadSuite workspace showing SquadHub, SquadBooks and Squad Payroll at a glance"
    >
      <div className="sq-win sq-app-shell">
        <aside className="sq-app-side" aria-hidden="true">
          <div className="sq-app-brand">
            <span className="sq-app-mark">S</span>
            <b>SquadSuite</b>
          </div>

          <nav className="sq-app-nav">
            <a className="on">
              <Ico name="home" size={11} />
              <span>Today</span>
              <i className="sq-app-active-dot" />
            </a>

            <div className="sq-app-sec">Apps</div>
            <a>
              <Ico name="hub" size={11} />
              <span>SquadHub</span>
            </a>
            <a>
              <Ico name="books" size={11} />
              <span>SquadBooks</span>
            </a>
            <a>
              <Ico name="payroll" size={11} />
              <span>Squad Payroll</span>
            </a>

            <div className="sq-app-sec">Business</div>
            <a>
              <Ico name="users" size={11} />
              <span>Team</span>
            </a>
            <a>
              <Ico name="layers" size={11} />
              <span>Settings</span>
            </a>
          </nav>

          <div className="sq-app-note">
            <b>Your business</b>
            <span>Studio North · 3 apps</span>
          </div>
        </aside>

        <div className="sq-app-stage">
          <div className="sq-app-topbar" aria-hidden="true">
            <span className="sq-app-toggle">
              <Ico name="panel" size={11} />
            </span>
            <div className="sq-app-search">
              <Ico name="search" size={10} />
              <span>Search projects, invoices, payroll...</span>
              <kbd>⌘K</kbd>
            </div>
            <div className="sq-app-top-right">
              <span className="sq-app-ws">Studio North</span>
              <span className="sq-app-av">SN</span>
            </div>
          </div>

          <div className="sq-app-main">
            <div className="sq-app-crumb">
              <span>
                <b>Your business</b> / Today
              </span>
              <small>Sample workspace</small>
            </div>

            <div className="sq-app-hero">
              <div>
                <div className="sq-app-eyebrow">
                  <i />
                  ALL YOUR APPS, ONE VIEW
                </div>
                <div className="sq-app-greet">
                  Good morning, Demo<span>.</span>
                </div>
                <p>Here’s what’s moving across your apps today.</p>
              </div>
              <span className="sq-app-create">
                <i aria-hidden="true">
                  <Ico name="hub" size={9} />
                </i>
                Open SquadHub
              </span>
            </div>

            <div className="sq-app-stats">
              {stats.map((s) => (
                <div className="sq-app-stat" key={s.label}>
                  <div className="sq-app-stat-top">
                    <span className="sq-app-stat-ico">
                      <Ico name={s.icon} size={11} />
                    </span>
                    <Ico name="arrow" size={10} className="sq-app-stat-arr" />
                  </div>
                  <b>{s.value}</b>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>

            <div className="sq-app-grid">
              <div className="sq-app-panel">
                <div className="sq-app-panel-head">
                  <b>Work in motion</b>
                  <span className="sq-app-chip">This week</span>
                </div>
                <div className="sq-app-income-val">13 items open</div>
                <div className="sq-app-income-sub">Across your apps · sample data</div>
                <div className="sq-app-chart" aria-hidden="true">
                  {bars.map(([label, h], idx) => (
                    <div className="sq-app-bar-col" key={label}>
                      <div className="sq-app-bar-track">
                        <i
                          className={`sq-app-bar${idx === bars.length - 1 ? ' is-brand' : ''}`}
                          style={{ height: `${h}%` }}
                        />
                      </div>
                      <span className={idx === bars.length - 1 ? 'on' : ''}>{label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="sq-app-panel sq-app-next">
                <div className="sq-app-panel-head">
                  <b>Your next move</b>
                  <Ico name="arrow" size={11} className="sq-app-stat-arr" />
                </div>
                <p className="sq-app-next-copy">
                  A little less admin.
                  <br />A little more time for your business.
                </p>
                <div className="sq-app-actions">
                  {actions.map(([title, sub, icon]) => (
                    <div className="sq-app-act" key={title}>
                      <span className="sq-app-act-ico">
                        <Ico name={icon} size={10} />
                      </span>
                      <div>
                        <b>{title}</b>
                        <span>{sub}</span>
                      </div>
                      <Ico name="right" size={10} className="sq-app-act-arr" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------- tiny mocks */

function MiniHub() {
  const rows = [
    ['Review launch brief', 'AK', 'To do'],
    ['Design the website', 'SM', 'In progress'],
    ['Share brand assets', 'JR', 'Done'],
  ]
  return (
    <div className="sq-mini sq-mini-hub">
      <div className="sq-mini-head">
        <b>This week</b>
        <span className="sq-sync">
          <i />
          SquadHub
        </span>
      </div>
      {rows.map(([task, who, state], i) => (
        <div className="sq-mini-task" key={task}>
          <span className="sq-mini-av">{who}</span>
          <b>{task}</b>
          <span className={`sq-mini-pill is-${i === 2 ? 'done' : i === 1 ? 'doing' : 'todo'}`}>
            {state}
          </span>
        </div>
      ))}
      <div className="sq-mini-foot">
        <span>Everyone sees the next step</span>
      </div>
    </div>
  )
}

function MiniBooks() {
  const rows = [
    ['INV-024', 'Website project', 'Paid'],
    ['INV-025', 'Brand identity', 'Draft'],
    ['INV-026', 'Monthly services', 'Sent'],
  ]
  return (
    <div className="sq-mini sq-mini-ledger">
      <div className="sq-mini-head">
        <b>Recent invoices</b>
        <span>Sample records</span>
      </div>
      {rows.map(([id, name, status]) => (
        <div className="sq-mini-row" key={id}>
          <span>{id}</span>
          <b>{name}</b>
          <span className={`sq-mini-pill is-${status === 'Paid' ? 'done' : 'todo'}`}>
            {status}
          </span>
        </div>
      ))}
      <div className="sq-mini-foot">Keep the details close.</div>
    </div>
  )
}

function MiniPayroll() {
  return (
    <div className="sq-mini sq-mini-people">
      <div className="sq-att">
        <div className="sq-att-ring">
          <b>96%</b>
          <span>present</span>
        </div>
        <div className="sq-att-copy">
          <b>June attendance</b>
          <span>24 working days</span>
          <span className="sq-sync">
            <i />
            Squad Payroll
          </span>
        </div>
      </div>
      <div className="sq-pay">
        <span>Salaries prepared</span>
        <b>₹4.62L</b>
      </div>
    </div>
  )
}

function AppVisual({ id }) {
  if (id === 'hub') return <MiniHub />
  if (id === 'books') return <MiniBooks />
  return <MiniPayroll />
}

/* ------------------------------------------------------------------ scene */

function SuiteScene() {
  const [cap, setCap] = useState(0)
  const pinRef = useRef(null)
  const sceneRef = useRef(null)
  const winRef = useRef(null)

  useEffect(() => {
    const pin = pinRef.current
    const scene = sceneRef.current
    if (!pin || !scene) return
    if (!window.matchMedia('(min-width: 1181px)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const cards = Array.from(scene.querySelectorAll('[data-fly]'))
    const lines = Array.from(scene.querySelectorAll('[data-line]'))
    let metrics = []
    let capIndex = 0

    scene.classList.add('is-scrub')

    const measure = () => {
      const cx = scene.clientWidth / 2
      const cy = scene.clientHeight / 2
      metrics = cards.map((el) => ({
        el,
        dx: cx - (el.offsetLeft + el.offsetWidth / 2),
        dy: cy - (el.offsetTop + el.offsetHeight / 2),
      }))
    }

    const ease = (t) => 1 - Math.pow(1 - t, 3)
    const clamp = (v) => Math.min(1, Math.max(0, v))

    const update = () => {
      const rect = pin.getBoundingClientRect()
      const total = pin.offsetHeight - window.innerHeight
      const p = clamp(-rect.top / Math.max(1, total))
      scene.style.setProperty('--p', p.toFixed(4))

      if (winRef.current) {
        const e = ease(clamp(p / 0.18))
        winRef.current.style.transform = `translate(-50%, -50%) scale(${(0.965 + 0.035 * e).toFixed(4)})`
      }

      metrics.forEach((m, i) => {
        const start = 0.16 + i * 0.06
        const t = clamp((p - start) / 0.3)
        const e = ease(t)
        m.el.style.opacity = t === 0 ? '0' : '1'
        m.el.style.transform = `translate3d(${((1 - e) * m.dx).toFixed(1)}px, ${((1 - e) * m.dy).toFixed(
          1,
        )}px, 0) scale(${(0.86 + 0.14 * e).toFixed(3)})`
        m.el.style.filter = t < 0.98 ? `blur(${((1 - e) * 8).toFixed(1)}px)` : 'none'
      })

      lines.forEach((line, i) => {
        const start = 0.24 + i * 0.05
        const t = ease(clamp((p - start) / 0.32))
        line.style.strokeDashoffset = String(1 - t)
        line.style.opacity = t > 0.02 ? '1' : '0'
      })

      const next = p < 0.4 ? 0 : p < 0.62 ? 1 : p < 0.84 ? 2 : 3
      if (next !== capIndex) {
        capIndex = next
        setCap(next)
      }
    }

    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        update()
      })
    }
    const onResize = () => {
      measure()
      update()
    }

    measure()
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      if (frame) window.cancelAnimationFrame(frame)
      scene.classList.remove('is-scrub')
      cards.forEach((el) => {
        el.style.opacity = ''
        el.style.transform = ''
        el.style.filter = ''
      })
    }
  }, [])

  return (
    <section className="sq-pin" ref={pinRef} id="suite" aria-label="SquadSuite and its apps">
      <div className="sq-sticky">
        <div className="sq-pin-inner sq-wrap">
          <div className="sq-pin-head">
            <span className="sq-eyebrow">
              <span aria-hidden="true">Your business / the app family</span>
            </span>
            <span className="sq-pin-hint">
              <i aria-hidden="true" />
              Scroll to assemble
            </span>
          </div>

          <div className="sq-scene" ref={sceneRef}>
            <div className="sq-dots" aria-hidden="true" />
            <div className="sq-ring" aria-hidden="true" />

            <svg
              className="sq-lines"
              viewBox="0 0 1120 600"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
            >
              {[
                'M560 300 C 470 288 250 200 112 132',
                'M560 300 C 650 292 870 220 1008 186',
                'M560 300 C 560 380 560 470 560 542',
              ].map((d) => (
                <path
                  key={d}
                  data-line
                  d={d}
                  pathLength="1"
                  stroke="var(--g300)"
                  strokeWidth="1"
                  strokeDasharray="0.012 0.014"
                  strokeDashoffset="1"
                />
              ))}
            </svg>

            <AppWindow innerRef={winRef} />

            {SCENE_APPS.map((app, i) => (
              <article
                className={`sq-float sq-float-${i}${cap === i + 1 ? ' is-focus' : ''}`}
                data-fly
                key={app.id}
              >
                <span className="sq-float-ico">
                  <Ico name={app.icon} size={16} />
                </span>
                <div className="sq-float-body">
                  <b>{app.short}</b>
                  <span>{app.kind}</span>
                </div>
                <i className="sq-dot" aria-hidden="true" />
              </article>
            ))}
          </div>

          <div className="sq-notes">
            <div className="sq-notes-copy" aria-live="polite">
              {CAPTIONS.map((c, i) => (
                <div className={`sq-note${cap === i ? ' on' : ''}`} key={c.n} aria-hidden={cap !== i}>
                  <span className="sq-note-n">{c.n}</span>
                  <div>
                    <h3>{c.title}</h3>
                    <p>{c.body}</p>
                  </div>
                </div>
              ))}
            </div>
            <ol className="sq-ind">
              {CAPTIONS.map((c, i) => (
                <li className={cap === i ? 'on' : ''} key={c.n}>
                  <span>{i + 1}</span>
                  <b>{c.short}</b>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------- page */

export default function SquadSuiteLanding() {
  const root = useRef(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const el = root.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const revealNodes = Array.from(el.querySelectorAll('[data-dz]'))

    const revealAbove = () => {
      const cutoff = window.innerHeight * 0.94
      revealNodes.forEach((n) => {
        if (!n.classList.contains('in') && n.getBoundingClientRect().top <= cutoff) {
          n.classList.add('in')
        }
      })
    }

    const onScroll = () => {
      setScrolled(window.scrollY > 8)
      if (!reduce) revealAbove()
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    if (reduce) {
      revealNodes.forEach((n) => n.classList.add('in'))
      return () => window.removeEventListener('scroll', onScroll)
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.05, rootMargin: '0px 0px -6% 0px' },
    )
    revealNodes.forEach((n) => io.observe(n))

    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [])

  return (
    <div className="sq-root" ref={root}>
      <a className="sq-skip" href="#main">
        Skip to content
      </a>

      <header className={`sq-nav${scrolled ? ' scrolled' : ''}`}>
        <div className="sq-wrap sq-nav-inner">
          <BrandMark />
          <nav className="sq-nav-links" aria-label="SquadSuite navigation">
            <a href="#suite">The suite</a>
            <a href="#apps">The apps</a>
            <a href="#questions">FAQs</a>
          </nav>
          <div className="sq-nav-cta">
            <a className="sq-btn ghost" href="#apps">
              Explore apps
            </a>
            <a className="sq-btn dark" href={talkUrl}>
              Book a call
            </a>
          </div>
        </div>
      </header>

      <main id="main">
        <div className="sq-top">
          <div className="sq-glow" aria-hidden="true" />
          <div className="sq-wrap">
            <header className="sq-hero">
              <span className="sq-badge sq-dz" data-dz style={{ transitionDelay: '.1s' }}>
                <span className="sq-badge-dot" aria-hidden="true" />
                SquadSuite <span className="sq-badge-sep">/</span> business apps that grow with you
              </span>
              <h1 className="sq-h1 sq-dz" data-dz style={{ transitionDelay: '.22s' }}>
                Big plans. Meet your
                <span className="sq-hero-line"> everyday apps.</span>
              </h1>
              <p className="sq-b1 sq-hero-sub sq-dz" data-dz style={{ transitionDelay: '.34s' }}>
                Projects, books and payday. Start with what you need today, and add more as your
                business grows.
              </p>
              <div className="sq-ctas sq-dz" data-dz style={{ transitionDelay: '.46s' }}>
                <a className="sq-btn dark" href="#apps">
                  Find your first app
                </a>
                <a className="sq-btn line" href={talkUrl}>
                  Talk to us
                </a>
              </div>
              <span className="sq-hero-hint sq-dz" data-dz style={{ transitionDelay: '.6s' }}>
                <i aria-hidden="true" />
                Scroll
              </span>
            </header>
          </div>
        </div>

        <SuiteScene />

        {/* ------------------------------------------------------------ apps */}
        <section className="sq-sec" id="apps">
          <div className="sq-wrap">
            <div className="sq-head">
              <div className="sq-dz" data-dz>
                <TypeLabel text="A good fit for your next step" />
                <h2 className="sq-h2">What needs a little more order?</h2>
              </div>
              <p className="sq-b1 sq-dz" data-dz style={{ transitionDelay: '.1s' }}>
                You don’t have to change everything at once. Pick the app that makes your next
                workday easier.
              </p>
            </div>

            <div className="sq-apps">
              {APPS.map((app, i) => (
                <article
                  className="sq-app-card sq-dz"
                  data-dz
                  key={app.id}
                  style={{ transitionDelay: `${i * 0.06}s` }}
                >
                  <div className="sq-app-visual" aria-hidden="true">
                    <AppVisual id={app.id} />
                  </div>
                  <div className="sq-app-copy">
                    <span className="sq-app-kind">
                      <Ico name={app.icon} size={15} />
                      {app.kind}
                    </span>
                    <h3>{app.name}</h3>
                    <h4>{app.headline}</h4>
                    <p>{app.description}</p>
                    <ul className="sq-app-feats">
                      {app.features.map((feature) => (
                        <li key={feature}>
                          <Ico name="check" size={12} />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <a
                      className="sq-app-link"
                      href={app.url}
                      {...(app.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    >
                      {app.cta}
                      <Ico name="arrow" size={14} />
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <div className="sq-quote sq-dz" data-dz>
              <p>“One app is a perfectly good start. Add the rest when the work asks for it.”</p>
              <span className="sq-quote-by">
                <span className="sq-org-mark">U</span>
                UpSquad · SquadSuite team
              </span>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------- growth */}
        <section className="sq-sec sq-grow-sec" id="grow">
          <div className="sq-wrap">
            <div className="sq-grow sq-dz" data-dz>
              <div className="sq-grow-left">
                <TypeLabel text="Small start. Room to grow." />
                <h2 className="sq-h2">Your business changes. Your tools should keep up.</h2>
                <p className="sq-b1">
                  Maybe today you only need a better way to run payroll. Later, you need help with
                  your books or a home for team projects. There’s an app for that next chapter, too.
                </p>
                <a className="sq-text-link" href={talkUrl}>
                  Talk through your business needs
                  <Ico name="arrow" size={14} />
                </a>
              </div>

              <div className="sq-grow-right">
                <span className="sq-grow-label">Your next chapter</span>
                {GROWTH.map((step, i) => (
                  <div className="sq-grow-step-wrap" key={step.title}>
                    <div className="sq-grow-step">
                      <span className="sq-grow-ico">
                        <Ico name={step.icon} size={17} />
                      </span>
                      <div className="sq-grow-step-copy">
                        <small>{step.stage}</small>
                        <strong>{step.title}</strong>
                      </div>
                      <span className="sq-grow-tag">{step.app}</span>
                    </div>
                    {i < GROWTH.length - 1 ? (
                      <span className="sq-grow-connector" aria-hidden="true" />
                    ) : null}
                  </div>
                ))}
                <p className="sq-grow-note">Your starting point. Your pace.</p>
              </div>
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------- roadmap */}
        <section className="sq-sec sq-roadmap-sec" id="roadmap">
          <div className="sq-wrap">
            <div className="sq-roadmap">
              <div className="sq-dz" data-dz>
                <TypeLabel text="What we’re working toward" />
                <h2 className="sq-h2">Closer connections. Less repeat work.</h2>
                <p className="sq-b1">
                  We’re bringing the family closer together. Shared sign-in, easier business
                  switching and workflows between apps are part of the SquadSuite direction.
                </p>
                <p className="sq-note-sm">
                  These suite-wide connections are planned. Today, each app has its own access and
                  setup.
                </p>
              </div>

              <div className="sq-roadmap-list">
                {ROADMAP.map(([title, text], i) => (
                  <div
                    className="sq-roadmap-item sq-dz"
                    data-dz
                    key={title}
                    style={{ transitionDelay: `${i * 0.06}s` }}
                  >
                    <span className="sq-roadmap-plus" aria-hidden="true">
                      +
                    </span>
                    <div>
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                    <span className="sq-planned">Planned</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------ faq */}
        <section className="sq-sec sq-faq-sec" id="questions">
          <div className="sq-wrap">
            <div className="sq-faq">
              <div className="sq-dz" data-dz>
                <TypeLabel text="A few things to know" />
                <h2 className="sq-h2">Good questions.</h2>
                <p className="sq-b1 sq-faq-lede">
                  Still unsure which app fits? Tell us how your business runs and we’ll point you
                  to the right place to start.
                </p>
                <a className="sq-text-link" href={talkUrl}>
                  Ask on WhatsApp
                  <Ico name="arrow" size={14} />
                </a>
              </div>
              <div className="sq-faq-list sq-dz" data-dz style={{ transitionDelay: '.08s' }}>
                {FAQS.map(([question, answer]) => (
                  <details key={question}>
                    <summary>
                      {question}
                      <span aria-hidden="true">+</span>
                    </summary>
                    <p>{answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------ cta */}
        <section className="sq-cta-wrap" id="contact">
          <div className="sq-wrap">
            <div className="sq-cta sq-dz" data-dz>
              <div className="sq-cta-inner">
                <TypeLabel text="Let’s make the everyday easier" />
                <h2 className="sq-h2">Start with one good decision.</h2>
                <p className="sq-b1">
                  Tell us what’s keeping your business busy. We’ll help you find the right app to
                  start.
                </p>
                <div className="sq-ctas">
                  <a
                    className="sq-btn dark"
                    href={contact(
                      'Hi UpSquad, I’m interested in SquadSuite. Can you help me choose an app for my business?',
                    )}
                  >
                    Find my fit on WhatsApp
                  </a>
                  <a className="sq-btn line" href="#apps">
                    Or explore the apps
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="sq-footer">
        <div className="sq-wrap sq-footer-inner">
          <div className="sq-footer-brand">
            <BrandMark isStatic />
            <p>The business software family, by UpSquad.</p>
          </div>
          <nav aria-label="Footer">
            <a href="/squadbooks/">SquadBooks</a>
            <a href="/privacy-policy/">Privacy</a>
            <a href="mailto:hello@upsquadconnect.com">Contact</a>
          </nav>
        </div>
      </footer>
    </div>
  )
}
