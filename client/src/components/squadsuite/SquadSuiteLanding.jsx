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
  chevron: <path d="m6 9 6 6 6-6" />,
  inbox: (
    <>
      <path d="M22 12h-6l-2 3h-4l-2-3H2" />
      <path d="M5.5 5.5 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.5A2 2 0 0 0 16.8 4H7.2a2 2 0 0 0-1.7 1.5Z" />
    </>
  ),
  file: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
    </>
  ),
  dots: (
    <>
      <circle cx="5" cy="12" r="1" />
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
    </>
  ),
  moon: <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />,
  star: <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1Z" />,
  play: <path d="m6 3 14 9-14 9z" />,
  repeat: (
    <>
      <path d="m17 2 4 4-4 4" />
      <path d="M3 11V9a4 4 0 0 1 4-4h14" />
      <path d="m7 22-4-4 4-4" />
      <path d="M21 13v2a4 4 0 0 1-4 4H3" />
    </>
  ),
  flag: <path d="M4 22V4a2 2 0 0 1 2-2h9l-1 4h6l-2 5 2 5h-6l-1-4H6" />,
  lifebuoy: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3.5" />
      <path d="m5.6 5.6 3.8 3.8M14.6 14.6l3.8 3.8M18.4 5.6l-3.8 3.8M9.4 14.6l-3.8 3.8" />
    </>
  ),
  chat: <path d="M21 11.5a8.4 8.4 0 0 1-8.5 8.5 8.6 8.6 0 0 1-3.9-.9L3 21l1.9-5.6A8.5 8.5 0 1 1 21 11.5Z" />,
  chart: (
    <>
      <path d="M3 3v18h18" />
      <path d="m7 15 4-5 3 3 4-6" />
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

// The header mega menu. One column per app, mirroring a product menu, plus a
// "More" column for the suite itself.
const PRODUCT_MENU = [
  {
    app: APPS[0],
    label: 'Projects',
    items: [
      ['Team conversations', 'Keep talk beside the work', 'chat'],
      ['Projects & tasks', 'Plan, assign and follow through', 'hub'],
      ['Shared workspaces', 'One home for your whole team', 'users'],
    ],
  },
  {
    app: APPS[1],
    label: 'Accounting',
    items: [
      ['Invoices & records', 'Bill clients and keep it in order', 'invoice'],
      ['Financial reports', 'See where the business stands', 'chart'],
      ['Organization access', 'Bring the right people in', 'users'],
    ],
  },
  {
    app: APPS[2],
    label: 'People',
    items: [
      ['Attendance tracking', 'Know who is in, without the chase', 'clock'],
      ['Salary calculations', 'Turn attendance into salaries', 'payroll'],
      ['Payslips', 'Share payday details in a few clicks', 'invoice'],
    ],
  },
]

const MENU_MORE = [
  ['The suite overview', 'See how the apps fit together', 'home', '#suite'],
  ['The apps', 'Compare what each one does', 'hub', '#apps'],
  ['FAQs', 'Straight answers before you start', 'plus', '#questions'],
  ['Book a call', 'Tell us how your business runs', 'chat', talkUrl],
]

// Floating cards in the pinned scene. Positions live in the CSS.
// SquadHub is the workspace in the middle; these are the connected apps
// floating around it.
const SCENE_APPS = [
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

function SquadHubWindow({ innerRef, focus = false }) {
  const quick = [
    { icon: 'home', label: 'My home', on: true },
    { icon: 'inbox', label: 'Inbox' },
    { icon: 'payroll', label: 'My Day' },
    { icon: 'repeat', label: 'Routines' },
    { icon: 'check', label: 'My Tasks' },
    { icon: 'flag', label: 'Goals' },
  ]
  const recents = [
    ['Candidates', ''],
    ['Daily Check-In', ''],
    ['Meetings', ''],
    ['Requirement Cards', '20'],
    ['Squad Clips', ''],
    ['SquadCRM TeamChat', ''],
  ]
  const stats = [
    ['New Tasks', '54', 'to review', 'human + ai concept ui', false],
    ['Today', '6', 'items', 'Google playstore account', false],
    ['Overdue', '1', 'items', 'GST filing', true],
    ['Tomorrow', '0', 'items', 'Wide open', false],
    ['All tasks', '161', 'items', 'GST filing', false],
  ]
  const chips = [
    ['Urgent', '21'],
    ['Work Overdue', '46'],
    ['Calls', '1'],
    ['Knowledge Doc', '6'],
    ['Goals', '1'],
  ]
  const priority = [
    ['review the current applicants and clear old ones', 'No dates', '5h 1m', false],
    ['GST filing', 'Work overdue · Nov 29 · Due Sep 25', '1h 14m', true],
    ['Email to Hashim, Shifas, Chindoora', 'Work overdue · Nov 30', '50m', true],
  ]

  return (
    <div className={`sq-win-wrap${focus ? ' is-focus' : ''}`} ref={innerRef}>
      <div
        className="sq-win sq-hub"
        role="img"
        aria-label="The SquadHub home screen in dark mode, showing Jeff's tasks, priorities and focus list"
      >
        <nav className="sq-hub-rail" aria-hidden="true">
          <span className="sq-hub-rail-logo" />
          {[
            ['home', 'Home', true],
            ['inbox', 'Inbox', false],
            ['check', 'Tasks', false],
            ['file', 'Docs', false],
            ['payroll', 'Cal', false],
            ['hub', 'Apps', false],
            ['books', 'Res', false],
            ['clock', 'Time', false],
            ['dots', 'More', false],
          ].map(([icon, label, on]) => (
            <span key={label} className={`sq-hub-rail-item${on ? ' is-on' : ''}`}>
              <Ico name={icon} size={12} />
              <small>{label}</small>
            </span>
          ))}
          <span className="sq-hub-rail-gap" />
          <span className="sq-hub-rail-item">
            <Ico name="lifebuoy" size={12} />
            <small>Support</small>
          </span>
          <span className="sq-hub-rail-item">
            <Ico name="moon" size={12} />
            <small>Theme</small>
          </span>
          <span className="sq-hub-rail-avatar">J</span>
        </nav>

        <aside className="sq-hub-side" aria-hidden="true">
          <div className="sq-hub-brand">
            <span className="sq-hub-brand-mark">S</span>
            <div>
              <b>SquadHub</b>
              <small>Powered by UpSquad</small>
            </div>
            <Ico name="chevron" size={8} className="sq-hub-collapse" />
          </div>

          <div className="sq-hub-search">
            <Ico name="search" size={8} />
            <span>Search or jump to...</span>
            <kbd>⌘K</kbd>
          </div>

          <div className="sq-hub-quick">
            {quick.map((item) => (
              <span key={item.label} className={`sq-hub-quick-item${item.on ? ' is-on' : ''}`}>
                <Ico name={item.icon} size={10} />
                {item.label}
              </span>
            ))}
          </div>

          <div className="sq-hub-side-label">
            Recent apps <span>All apps</span>
          </div>
          <div className="sq-hub-recents">
            {recents.map(([label, count]) => (
              <span key={label}>
                <i />
                {label}
                {count ? <em>{count}</em> : null}
              </span>
            ))}
          </div>

          <div className="sq-hub-toggle">
            <span className="is-on">Work</span>
            <span>Chat</span>
          </div>

          <div className="sq-hub-side-label">Favorites</div>
          <div className="sq-hub-recents">
            <span>
              <i />
              Development
            </span>
            <span>
              <i />
              Squadbooks
            </span>
          </div>

          <div className="sq-hub-side-label">
            Workspaces <span>+</span>
          </div>
          <div className="sq-hub-recents">
            <span>
              <i />
              Made by us
            </span>
            <span>
              <i />
              tag connect
            </span>
            <span>
              <i />
              Santhigiri
            </span>
            <span>
              <i />
              Growth Digital Hub
            </span>
          </div>

          <div className="sq-hub-side-label">Channels</div>
          <div className="sq-hub-recents">
            <span>
              <i /># general
            </span>
            <span>
              <i /># daily-ops
            </span>
          </div>
        </aside>

        <div className="sq-hub-main">
          <div className="sq-hub-tabs" aria-hidden="true">
            <span className="is-on">
              <Ico name="home" size={8} />
              Home
              <b>×</b>
            </span>
            <span>
              <Ico name="books" size={8} />
              Squad Clips
            </span>
            <span className="sq-hub-tabs-plus">+</span>
          </div>

          <div className="sq-hub-scroll">
            <span className="sq-hub-date">Tuesday, Dec 1 · Week 49 · Q4</span>

            <div className="sq-hub-hero">
              <div>
                <h3>
                  Good morning, Jeff<span>.</span>
                </h3>
                <p>A focused hour beats a scattered day.</p>
              </div>
              <div className="sq-hub-timer">
                <div className="sq-hub-ring">
                  <b>0%</b>
                </div>
                <div>
                  <div className="sq-hub-timer-val">
                    <b>0m</b>
                    <span>worked</span>
                  </div>
                  <div className="sq-hub-timer-meta">of 9h · 0% · Not tracking</div>
                  <div className="sq-hub-timer-actions">
                    <span>
                      <Ico name="play" size={5} />
                      Work
                    </span>
                    <span>
                      <Ico name="play" size={5} />
                      Break
                    </span>
                    <span>
                      <Ico name="play" size={5} />
                      No work
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="sq-hub-stats">
              {stats.map(([label, value, unit, note, red]) => (
                <div className="sq-hub-stat" key={label}>
                  <div className="sq-hub-stat-lbl">
                    <i />
                    {label}
                  </div>
                  <div className={`sq-hub-stat-val${red ? ' is-red' : ''}`}>
                    <b>{value}</b>
                    <span>{unit}</span>
                  </div>
                  <div className="sq-hub-stat-note">{note}</div>
                </div>
              ))}
            </div>

            <div className="sq-hub-chips">
              {chips.map(([label, count]) => (
                <span className="sq-hub-chip" key={label}>
                  <i />
                  {label}
                  <b>{count}</b>
                </span>
              ))}
            </div>

            <div className="sq-hub-panel">
              <div className="sq-hub-panel-head">
                <span className="sq-hub-dot-green" />
                In progress <em>1</em>
                <span className="sq-hub-panel-right">
                  <Ico name="clock" size={6} />
                  1h
                </span>
              </div>
              <div className="sq-hub-task">
                <span className="sq-hub-checkbox" />
                <div className="sq-hub-task-copy">
                  <b>Recheck candidates module with onboarding modules — can we merge the 2?</b>
                  <span>
                    No dates <i>10m</i>
                  </span>
                </div>
                <span className="sq-hub-avatar is-blue">J</span>
              </div>
            </div>

            <div className="sq-hub-panel">
              <div className="sq-hub-panel-head">
                <Ico name="star" size={8} className="sq-hub-star-ico" />
                Top Priority <em>3 items</em>
              </div>
              {priority.map(([title, meta, time, late]) => (
                <div className="sq-hub-task" key={title}>
                  <span className="sq-hub-checkbox" />
                  <div className="sq-hub-task-copy">
                    <b>{title}</b>
                    <span className={late ? 'is-late' : ''}>
                      {meta} <i>{time}</i>
                    </span>
                  </div>
                  <span className="sq-hub-avatar is-blue">J</span>
                </div>
              ))}
            </div>

            <div className="sq-hub-panel sq-hub-focuspanel">
              <div className="sq-hub-panel-head">
                <Ico name="check" size={8} />
                Focus list <em>15</em>
                <span className="sq-hub-focus-group">Group: Task type</span>
              </div>
              <div className="sq-hub-task">
                <span className="sq-hub-checkbox" />
                <div className="sq-hub-task-copy">
                  <b>Call with Chindoora about the GST filing</b>
                  <span>
                    Today <i>30m</i>
                  </span>
                </div>
                <span className="sq-hub-avatar is-blue">J</span>
              </div>
              <div className="sq-hub-task">
                <span className="sq-hub-checkbox" />
                <div className="sq-hub-task-copy">
                  <b>Review the onboarding flow</b>
                  <span>
                    Tomorrow <i>20m</i>
                  </span>
                </div>
                <span className="sq-hub-avatar">J</span>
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
    <section className="sq-pin" ref={pinRef} id="suite" aria-label="SquadHub and its connected apps">
      <div className="sq-sticky">
        <div className="sq-pin-inner sq-wrap">
          <div className="sq-pin-head">
            <span className="sq-eyebrow">
              <span aria-hidden="true">Your business / connected apps</span>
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
                'M560 300 C 460 292 250 200 104 164',
                'M560 300 C 660 292 880 276 1016 258',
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

            <SquadHubWindow innerRef={winRef} focus={cap === 1} />

            {SCENE_APPS.map((app, i) => (
              <article
                className={`sq-float sq-float-${i}${cap === i + 2 ? ' is-focus' : ''}`}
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
  const navRef = useRef(null)
  const triggerRef = useRef(null)
  const panelRef = useRef(null)
  const focusMenuOnOpen = useRef(false)
  const canHover = useRef(false)
  const openedByHover = useRef(false)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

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

  // Hover-capable pointers open the products menu on hover; touch devices tap.
  useEffect(() => {
    canHover.current = window.matchMedia('(hover: hover)').matches
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const close = () => {
      openedByHover.current = false
      setMenuOpen(false)
    }
    const onPointerDown = (event) => {
      if (!navRef.current?.contains(event.target)) close()
    }
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      close()
      triggerRef.current?.focus()
    }
    const onScroll = () => close()

    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('scroll', onScroll)
    }
  }, [menuOpen])

  // Keyboard activation moves focus into the menu; mouse users keep their pointer.
  useEffect(() => {
    if (!menuOpen || !focusMenuOnOpen.current) return
    focusMenuOnOpen.current = false
    panelRef.current?.querySelector('a')?.focus()
  }, [menuOpen])

  const closeMenu = () => {
    openedByHover.current = false
    setMenuOpen(false)
  }
  const openFromHover = () => {
    if (!canHover.current || menuOpen) return
    openedByHover.current = true
    setMenuOpen(true)
  }
  const onNavLeave = () => {
    if (!openedByHover.current) return
    openedByHover.current = false
    setMenuOpen(false)
  }

  return (
    <div className="sq-root" ref={root}>
      <a className="sq-skip" href="#main">
        Skip to content
      </a>

      <header
        ref={navRef}
        className={`sq-nav${scrolled ? ' scrolled' : ''}${menuOpen ? ' menu-open' : ''}`}
        onMouseLeave={onNavLeave}
      >
        <div className="sq-wrap sq-nav-inner">
          <BrandMark />
          <nav className="sq-nav-links" aria-label="SquadSuite navigation">
            <button
              type="button"
              ref={triggerRef}
              className="sq-menu-trigger"
              aria-expanded={menuOpen}
              aria-controls="sq-products-panel"
              aria-haspopup="true"
              onMouseEnter={openFromHover}
              onClick={(event) => {
                // A hover-opened menu is pinned open by the first click; a
                // touch tap (no hover) simply toggles.
                if (openedByHover.current) {
                  openedByHover.current = false
                  setMenuOpen(true)
                  return
                }
                if (event.detail === 0) focusMenuOnOpen.current = true
                setMenuOpen((open) => !open)
              }}
            >
              Products
              <Ico name="chevron" size={13} />
            </button>
            <a href="#suite">The suite</a>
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

        {menuOpen ? (
          <nav
            className="sq-menu"
            id="sq-products-panel"
            ref={panelRef}
            aria-label="SquadSuite products"
          >
            <div className="sq-wrap sq-menu-inner">
              {PRODUCT_MENU.map(({ app, label, items }) => (
                <div className={`sq-menu-col is-${app.id}`} key={app.id}>
                  <span className="sq-menu-label">{label}</span>
                  <a
                    className="sq-menu-app"
                    href={app.url}
                    {...(app.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    onClick={closeMenu}
                  >
                    <span className={`sq-menu-app-ico is-${app.id}`}>
                      <Ico name={app.icon} size={17} />
                    </span>
                    <span className="sq-menu-app-copy">
                      <b>{app.name}</b>
                      <small>{app.kind}</small>
                    </span>
                    <Ico name="arrow" size={13} className="sq-menu-app-arr" />
                  </a>
                  <ul className="sq-menu-list">
                    {items.map(([title, text, icon]) => (
                      <li key={title}>
                        <a
                          href={app.url}
                          {...(app.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                          onClick={closeMenu}
                        >
                          <span className="sq-menu-ico">
                            <Ico name={icon} size={12} />
                          </span>
                          <span className="sq-menu-item-copy">
                            <b>{title}</b>
                            <small>{text}</small>
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              <div className="sq-menu-col sq-menu-col-more">
                <span className="sq-menu-label">More</span>
                <span className="sq-menu-app is-static">
                  <span className="sq-menu-app-ico is-suite">S</span>
                  <span className="sq-menu-app-copy">
                    <b>SquadSuite</b>
                    <small>The app family</small>
                  </span>
                </span>
                <ul className="sq-menu-list">
                  {MENU_MORE.map(([title, text, icon, href]) => (
                    <li key={title}>
                      <a
                        href={href}
                        onClick={closeMenu}
                        {...(href.startsWith('http')
                          ? { target: '_blank', rel: 'noreferrer' }
                          : {})}
                      >
                        <span className="sq-menu-ico">
                          <Ico name={icon} size={12} />
                        </span>
                        <span className="sq-menu-item-copy">
                          <b>{title}</b>
                          <small>{text}</small>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </nav>
        ) : null}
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
