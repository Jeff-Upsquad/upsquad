'use client'

import { useEffect, useRef, useState } from 'react'

const wa = (name = 'SquadBooks') =>
  `https://wa.me/919995266385?text=${encodeURIComponent(
    `Hi UpSquad, I want to know more about ${name} and connected apps.`,
  )}`

// The "already using your own software" CTA asks a different question, so it
// gets its own prefilled message instead of the generic app enquiry.
const waOwnSoftware = () =>
  `https://wa.me/919995266385?text=${encodeURIComponent(
    'Hi UpSquad, I already use accounting software. I want an accountant who works in it.',
  )}`

const ICONS = {
  receipt: (
    <>
      <path d="M6 2h12v20l-3-2-3 2-3-2-3 2z" />
      <path d="M9 7h6M9 11h6M9 15h4" />
    </>
  ),
  layers: (
    <>
      <path d="m12 2 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5" />
      <path d="m3 17 9 5 9-5" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  spark: (
    <>
      <path d="M12 3l1.9 5.5 5.6 1.9-5.6 1.9L12 18l-1.9-5.7L4.5 10.4l5.6-1.9Z" />
      <path d="M19 17.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7Z" />
    </>
  ),
  home: (
    <>
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <path d="M9 22V12h6v10" />
    </>
  ),
  invoice: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M8 13h8M8 17h5" />
    </>
  ),
  ledger: (
    <>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </>
  ),
  bank: (
    <>
      <path d="m3 10 9-6 9 6" />
      <path d="M5 10v9M19 10v9M9 10v9M15 10v9M3 21h18" />
    </>
  ),
  chart: (
    <>
      <path d="M3 3v18h18" />
      <path d="m7 15 4-5 3 3 4-6" />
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
  down: <path d="M12 5v14m0 0 6-6m-6 6-6-6" />,
  link: (
    <>
      <path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7" />
      <path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </>
  ),
  bot: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />,
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  trending: (
    <>
      <path d="m22 7-8.5 8.5-5-5L2 17" />
      <path d="M16 7h6v6" />
    </>
  ),
  wallet: (
    <>
      <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
      <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
    </>
  ),
  right: (
    <>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  panel: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M9 3v18" />
    </>
  ),
}

function Ico({ name, size = 18, className = '' }) {
  return (
    <svg
      className={`sb-ico${className ? ` ${className}` : ''}`}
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

/* ------------------------------------------------------------------ data */

const APPS = {
  cashbook: {
    name: 'Squad Cashbook',
    icon: 'receipt',
    kind: 'Cash & expenses',
    status: 'App available',
    state: 'live',
    desc: 'Capture cash in and out, expenses, cheques and receipt photos from your team.',
    platforms: ['Web', 'Android'],
    note: 'iOS release not confirmed. Native Mac and Windows apps are not confirmed.',
    url: wa('Squad Cashbook'),
  },
  inventory: {
    name: 'SquadBooks Inventory',
    icon: 'layers',
    kind: 'Stock control',
    status: 'Explore with us',
    state: 'soon',
    desc: 'Manage products, stock movement and inventory records alongside your accounting workflow.',
    platforms: ['Web'],
    note: 'Web only for now.',
    url: wa('SquadBooks Inventory'),
  },
  crm: {
    name: 'Squad CRM',
    icon: 'users',
    kind: 'Customer relationships',
    status: 'Connection planned',
    state: 'plan',
    desc: 'Keep a separate customer record with invoices and conversations for better follow-up.',
    platforms: ['Web', 'Android'],
    extra: ['Mac · local build'],
    note: 'Mac builds exist; public distribution is not confirmed. Native iOS and Windows releases are not confirmed.',
    url: wa('Squad CRM'),
  },
  payroll: {
    name: 'Squad Payroll',
    icon: 'clock',
    kind: 'Attendance & payroll',
    status: 'App available',
    state: 'live',
    desc: 'Record attendance, calculate salaries and prepare payslips in one focused app.',
    platforms: ['Web', 'Android'],
    extra: ['iOS · planned'],
    note: 'Use the web app on Mac or Windows. Separate native desktop apps are not confirmed.',
    url: 'https://squadpayroll.upsquadconnect.com',
    demo: [
      ['Try web demo', 'https://squadpayroll.upsquadconnect.com/app.html?demo=1'],
      ['Try mobile demo', 'https://squadpayroll.upsquadconnect.com/mobile-demo.html'],
    ],
  },
  attendance: {
    name: 'Squad Attendance',
    icon: 'check',
    kind: 'Attendance only',
    status: 'App available',
    state: 'live',
    desc: 'Record daily attendance when you handle payroll elsewhere.',
    platforms: ['Web', 'Android'],
    extra: ['iOS · planned'],
    note: 'Use the web app on Mac or Windows. Separate native desktop apps are not confirmed.',
    url: 'https://attendanceapp.upsquadconnect.com',
  },
  face: {
    name: 'Face Recognition Attendance',
    icon: 'users',
    kind: 'Phone check-in',
    status: 'Coming soon',
    state: 'soon',
    desc: 'Turn an old smartphone into a touchless entrance kiosk. Part of the Squad Payroll roadmap.',
    platforms: [],
    extra: ['Coming soon'],
    note: 'Phone-based attendance kiosk in development. Platforms will be announced at launch.',
    url: wa('Face Recognition Attendance'),
    linkLabel: 'Notify me at launch',
  },
  recruit: {
    name: 'Squad Recruit',
    icon: 'spark',
    kind: 'Candidate operations · working name',
    status: 'App available · working name',
    state: 'live',
    desc: 'Manage candidates sourced through job portals, then organize conversations, proposals, follow-ups and automations.',
    platforms: ['Web', 'Android'],
    note: 'Based on the existing SquadHire CRM. Native iOS, Mac and Windows releases are not confirmed.',
    url: wa('Squad Recruit'),
  },
  bots: {
    name: 'Squad Bots',
    icon: 'spark',
    kind: 'AI accountant',
    status: 'Connection planned',
    state: 'plan',
    desc: 'Create an AI accountant bot and connect it with SquadBooks for supported accounting tasks and insights.',
    platforms: ['Web', 'Android'],
    extra: ['Mac · local build'],
    note: 'Mac companion is a local build, not a public release. Native iOS and Windows releases are not confirmed.',
    url: wa('Squad Bots'),
  },
}

const GROUP_ICONS = {
  cash: 'receipt',
  inventory: 'layers',
  customers: 'users',
  people: 'clock',
  ai: 'spark',
}

// What every accounting subscription includes, next to the software itself.
// The app names mirror APPS below — update both together.
const HUMAN_POINTS = [
  'A dedicated accountant assigned to your business.',
  'Two secondary accountants cover leave, backups and extra work.',
  'A Squad Manager keeps the work moving and answers you.',
  'GST, payroll and month-end close handled in the same place as the books.',
]

const SUITE_ADDONS = [
  'Squad Cashbook',
  'SquadBooks Inventory',
  'Squad Payroll',
  'Squad Attendance',
  'Squad CRM',
  'Squad Bots',
]

const GROUPS = [
  {
    id: 'cash',
    n: '01',
    label: 'Cash & expenses',
    title: 'Cash & expense management',
    intro:
      'Squad Cashbook is the transaction capture app around your SquadBooks accounting core.',
    apps: ['cashbook'],
    flow: [
      ['Receipt photo', 'Capture'],
      ['Cash & expense entry', 'Review'],
      ['Accounting record', 'SquadBooks'],
    ],
  },
  {
    id: 'inventory',
    n: '02',
    label: 'Inventory',
    title: 'Inventory management',
    intro: 'Add inventory management when your business buys, stores or sells products.',
    apps: ['inventory'],
    flow: [
      ['Products & stock', 'Inventory'],
      ['Sales & purchases', 'Review'],
      ['Accounting record', 'SquadBooks'],
    ],
  },
  {
    id: 'customers',
    n: '03',
    label: 'Customers',
    title: 'Customer relationship management',
    intro:
      'Use CRM for customer relationships, with SquadBooks remaining your accounting home.',
    apps: ['crm'],
    flow: [
      ['Customer & invoice', 'SquadBooks'],
      ['Customer workspace', 'CRM'],
      ['Conversation & follow-up', 'Your team'],
    ],
  },
  {
    id: 'people',
    n: '04',
    label: 'People & hiring',
    title: 'HR, attendance & hiring',
    intro: 'From the first candidate conversation to daily attendance and payday.',
    apps: ['payroll', 'attendance', 'face', 'recruit'],
    flow: [
      ['Attendance', 'Your team'],
      ['Salaries & payslips', 'Payroll'],
      ['Accounting workflow', 'SquadBooks'],
    ],
  },
  {
    id: 'ai',
    n: '05',
    label: 'AI & automation',
    title: 'AI accountant & automation',
    intro: 'Bring useful AI into the workflows your team already knows.',
    apps: ['bots'],
    flow: [
      ['Accounting task', 'Your team'],
      ['Accountant bot', 'Squad Bots'],
      ['Review & approve', 'Your accountant'],
    ],
  },
]

const SCENE_APPS = [
  { id: 'cashbook', short: 'Cashbook', kind: 'Cash in & out', icon: 'receipt', state: 'live' },
  { id: 'inventory', short: 'Inventory', kind: 'Products & stock', icon: 'layers', state: 'soon' },
  { id: 'crm', short: 'CRM', kind: 'Customer records', icon: 'users', state: 'plan' },
  { id: 'payroll', short: 'Payroll', kind: 'Attendance & payslips', icon: 'clock', state: 'live' },
  { id: 'bots', short: 'Squad Bots', kind: 'AI accountant', icon: 'spark', state: 'plan' },
]

const CAPTIONS = [
  {
    n: '01',
    short: 'The core',
    title: 'SquadBooks holds the books',
    body: 'Invoices, records and reports live in one accounting core your team already knows.',
  },
  {
    n: '02',
    short: 'Cash & expenses',
    title: 'Capture cash where it happens',
    body: 'Receipt photos, cheques and cash entries are recorded in the field and posted straight to the core.',
  },
  {
    n: '03',
    short: 'Stock & customers',
    title: 'Stay close to the numbers',
    body: 'Inventory and customer records sit beside the invoices and balances they move.',
  },
  {
    n: '04',
    short: 'People & AI',
    title: 'Add people and an AI accountant',
    body: 'Payroll, attendance and Squad Bots read the same ledger, so nothing has to be reconciled twice.',
  },
]

const FEATURES = [
  {
    key: 'ledger',
    title: 'One core ledger',
    body: 'Every app posts into SquadBooks, so invoices, receipts and reports always agree.',
  },
  {
    key: 'cash',
    title: 'Cash captured on the spot',
    body: 'Your team photographs a receipt or logs cash in and out; the entry lands in the books.',
  },
  {
    key: 'people',
    title: 'People and payroll connected',
    body: 'Attendance becomes salaries, and salaries become a journal entry without re-typing.',
  },
  {
    key: 'ai',
    title: 'An AI accountant on call',
    body: 'Squad Bots read the same ledger to flag overdue invoices and draft the follow-up.',
  },
]

const GLANCE = [
  { value: 1, suffix: '', label: 'accounting core', note: 'SquadBooks holds invoices, records and reports.' },
  { value: 5, suffix: '', label: 'specialist areas', note: 'Cash, inventory, customers, people and AI.' },
  { value: 8, suffix: '', label: 'connected apps', note: 'Add only the ones your business actually needs.' },
]

// Source → ledger diagram. The canvas is a fixed 1200×660 box so the HTML
// cards (positioned in %) always sit exactly on the SVG path anchors.
const FLOW_SOURCES = [
  { id: 'cashbook', name: 'Squad Cashbook', short: 'Cashbook', meta: 'Cash & expenses', metaShort: 'Expenses', icon: 'receipt', state: 'live', top: '6.06%' },
  { id: 'inventory', name: 'SquadBooks Inventory', short: 'Inventory', meta: 'Products & stock', metaShort: 'Stock', icon: 'layers', state: 'soon', top: '23.94%' },
  { id: 'crm', name: 'Squad CRM', short: 'CRM', meta: 'Customers & invoices', metaShort: 'Customers', icon: 'users', state: 'plan', top: '41.82%' },
  { id: 'payroll', name: 'Squad Payroll', short: 'Payroll', meta: 'Attendance & payroll', metaShort: 'Attendance', icon: 'clock', state: 'live', top: '59.7%' },
  { id: 'bots', name: 'Squad Bots', short: 'Bots', meta: 'AI accountant', metaShort: 'AI', icon: 'spark', state: 'plan', top: '77.58%' },
]

const FLOW_PATHS = [
  'M396 82 C 560 82 612 232 780 255',
  'M396 200 C 560 200 618 262 780 285',
  'M396 318 C 560 318 620 306 780 315',
  'M396 436 C 560 436 618 348 780 345',
  'M396 554 C 560 554 612 420 780 375',
]

// Compact layout (phones): fixed 48x310 connector plate, so the curves and
// travelling dots keep their geometry while only the card widths flex.
const FLOW_COMPACT_PATHS = [
  'M0 27 C 30 27 30 70 60 70',
  'M0 91 C 30 91 30 110 60 110',
  'M0 155 C 30 155 30 150 60 150',
  'M0 219 C 30 219 30 190 60 190',
  'M0 283 C 30 283 30 230 60 230',
]

const FLOW_ROWS = [
  { label: 'Sales invoices', short: 'Invoices', count: '386 entries', countShort: '386' },
  { label: 'Cash & receipts', short: 'Cash', count: '214 entries', countShort: '214' },
  { label: 'Stock movements', short: 'Stock', count: '282 entries', countShort: '282' },
  { label: 'Payroll journals', short: 'Payroll', count: '402 entries', countShort: '402' },
]

/* ------------------------------------------------------------- fragments */

function Status({ state, children }) {
  return (
    <span className={`sb-status sb-status-${state}`}>
      <i aria-hidden="true" />
      {children}
    </span>
  )
}

function PlatformChips({ app }) {
  return (
    <span className="sb-platforms">
      {app.platforms.map((p) => (
        <span key={p}>{p}</span>
      ))}
      {(app.extra || []).map((p) => (
        <span className="is-planned" key={p}>
          {p}
        </span>
      ))}
    </span>
  )
}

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
    <span className="sb-eyebrow" aria-label={text}>
      <span ref={ref} aria-hidden="true" />
      <span className="sb-caret" aria-hidden="true" />
    </span>
  )
}

/* ------------------------------------------------------------- dashboard */

function Dashboard({ innerRef }) {
  const stats = [
    { label: 'Total Receivables', value: '₹12,81,000.00', icon: 'trending' },
    { label: 'Total Payables', value: '₹1,73,000.00', icon: 'wallet' },
    { label: 'Cash in Hand', value: '₹8,41,100.00', icon: 'bank', brand: true },
    { label: 'Customers with balances', value: '8', icon: 'users' },
  ]
  const bars = [
    ['Jan', 42],
    ['Feb', 56],
    ['Mar', 64],
    ['Apr', 72],
    ['May', 81],
    ['Jun', 98],
  ]
  const actions = [
    ['Create an invoice', 'Turn your work into your next payment', 'invoice'],
    ['Add a customer', 'Keep every relationship in one place', 'users'],
    ['Record an expense', 'Stay on top of where your money goes', 'wallet'],
  ]

  return (
    <div className="sb-win-wrap" ref={innerRef}>
      <div className="sb-win sb-app-shell">
        <aside className="sb-app-side" aria-hidden="true">
          <div className="sb-app-brand">
            <span className="sb-app-mark">S</span>
            <b>SquadBooks</b>
          </div>

          <nav className="sb-app-nav">
            <a className="on">
              <Ico name="home" size={11} />
              <span>Home</span>
              <i className="sb-app-active-dot" />
            </a>

            <div className="sb-app-sec">Sales</div>
            <a>
              <Ico name="users" size={11} />
              <span>Customers</span>
            </a>
            <a>
              <Ico name="invoice" size={11} />
              <span>Invoices</span>
            </a>
            <a>
              <Ico name="receipt" size={11} />
              <span>Quotes</span>
            </a>
            <a>
              <Ico name="check" size={11} />
              <span>Payments Received</span>
            </a>

            <div className="sb-app-sec">Purchases</div>
            <a>
              <Ico name="layers" size={11} />
              <span>Vendors</span>
            </a>
            <a>
              <Ico name="wallet" size={11} />
              <span>Bills &amp; Expenses</span>
            </a>

            <div className="sb-app-sec">Accounting</div>
            <a>
              <Ico name="bank" size={11} />
              <span>Banking</span>
            </a>
            <a>
              <Ico name="ledger" size={11} />
              <span>Chart of Accounts</span>
            </a>
            <a>
              <Ico name="chart" size={11} />
              <span>Reports</span>
            </a>
          </nav>

          <div className="sb-app-note">
            <b>Team &amp; access</b>
            <span>Manage members in Settings → Team.</span>
          </div>
        </aside>

        <div className="sb-app-stage">
          <div className="sb-app-topbar" aria-hidden="true">
            <span className="sb-app-toggle">
              <Ico name="panel" size={11} />
            </span>
            <div className="sb-app-search">
              <Ico name="search" size={10} />
              <span>Search customers, invoices, items...</span>
              <kbd>⌘K</kbd>
            </div>
            <div className="sb-app-top-right">
              <span className="sb-app-ws">Squad Creative Studio</span>
              <span className="sb-app-av">DE</span>
            </div>
          </div>

          <div className="sb-app-main">
            <div className="sb-app-crumb">
              <span>
                <b>Workspace</b> / Overview
              </span>
              <small>Live workspace preview</small>
            </div>

            <div className="sb-app-hero">
              <div>
                <div className="sb-app-eyebrow">
                  <i />
                  YOUR FINANCIAL PICTURE
                </div>
                <div className="sb-app-greet">
                  Good evening, Demo<span>.</span>
                </div>
                <p>Here’s how things are looking at Squad Creative Studio.</p>
              </div>
              <span className="sb-app-create">
                <i aria-hidden="true">
                  <Ico name="plus" size={9} />
                </i>
                Create invoice
              </span>
            </div>

            <div className="sb-app-stats">
              {stats.map((s) => (
                <div className="sb-app-stat" key={s.label}>
                  <div className="sb-app-stat-top">
                    <span className={`sb-app-stat-ico${s.brand ? ' is-brand' : ''}`}>
                      <Ico name={s.icon} size={11} />
                    </span>
                    <Ico name="arrow" size={10} className="sb-app-stat-arr" />
                  </div>
                  <b>{s.value}</b>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>

            <div className="sb-app-grid">
              <div className="sb-app-panel">
                <div className="sb-app-panel-head">
                  <b>Income overview</b>
                  <span className="sb-app-chip">Jan – Jun</span>
                </div>
                <div className="sb-app-income-val">₹4,93,000.00</div>
                <div className="sb-app-income-sub">
                  June income · ₹23,59,700.00 over six months
                </div>
                <div className="sb-app-chart" aria-hidden="true">
                  {bars.map(([m, h], idx) => (
                    <div className="sb-app-bar-col" key={m}>
                      <div className="sb-app-bar-track">
                        <i
                          className={`sb-app-bar${idx === bars.length - 1 ? ' is-brand' : ''}`}
                          style={{ height: `${h}%` }}
                        />
                      </div>
                      <span className={idx === bars.length - 1 ? 'on' : ''}>{m}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="sb-app-panel sb-app-next">
                <div className="sb-app-panel-head">
                  <b>Your next move</b>
                  <Ico name="arrow" size={11} className="sb-app-stat-arr" />
                </div>
                <p className="sb-app-next-copy">
                  A little less admin.
                  <br />A little more time for your business.
                </p>
                <div className="sb-app-actions">
                  {actions.map(([title, sub, icon]) => (
                    <div className="sb-app-act" key={title}>
                      <span className="sb-app-act-ico">
                        <Ico name={icon} size={10} />
                      </span>
                      <div>
                        <b>{title}</b>
                        <span>{sub}</span>
                      </div>
                      <Ico name="right" size={10} className="sb-app-act-arr" />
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

/* ---------------------------------------------------------------- scene */

function CoreScene() {
  const [cap, setCap] = useState(0)
  const pinRef = useRef(null)
  const sceneRef = useRef(null)
  const winRef = useRef(null)

  useEffect(() => {
    const pin = pinRef.current
    const scene = sceneRef.current
    if (!pin || !scene) return
    const desktop = window.matchMedia('(min-width: 1181px)')
    if (!desktop.matches) return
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
        const start = 0.16 + i * 0.055
        const t = clamp((p - start) / 0.3)
        const e = ease(t)
        m.el.style.opacity = t === 0 ? '0' : '1'
        m.el.style.transform = `translate3d(${((1 - e) * m.dx).toFixed(1)}px, ${((1 - e) * m.dy).toFixed(1)}px, 0) scale(${(0.86 + 0.14 * e).toFixed(3)})`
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
    <section className="sb-pin" ref={pinRef} aria-label="SquadBooks and its connected apps">
      <div className="sb-sticky">
        <div className="sb-pin-inner sb-wrap">
          <div className="sb-pin-head">
            <span className="sb-eyebrow">
              <span aria-hidden="true">Your business / connected apps</span>
            </span>
            <span className="sb-pin-hint">
              <i aria-hidden="true" />
              Scroll to assemble
            </span>
          </div>

          <div className="sb-scene" ref={sceneRef}>
            <div className="sb-dots" aria-hidden="true" />
            <div className="sb-ring" aria-hidden="true" />

            <svg
              className="sb-lines"
              viewBox="0 0 1120 600"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
            >
              {[
                'M560 300 C 470 292 250 180 112 92',
                'M560 300 C 650 292 870 170 1008 74',
                'M560 300 C 470 320 250 420 116 486',
                'M560 300 C 650 320 870 440 1006 508',
                'M560 300 C 560 380 560 470 560 548',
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

            <Dashboard innerRef={winRef} />

            {SCENE_APPS.map((app, i) => (
              <article className={`sb-float sb-float-${i}`} data-fly key={app.id}>
                <span className={`sb-float-ico is-${app.state}`}>
                  <Ico name={app.icon} size={16} />
                </span>
                <div className="sb-float-body">
                  <b>{app.short}</b>
                  <span>{app.kind}</span>
                </div>
                <i className={`sb-dot is-${app.state}`} aria-hidden="true" />
              </article>
            ))}
          </div>

          <div className="sb-notes">
            <div className="sb-notes-copy" aria-live="polite">
              {CAPTIONS.map((c, i) => (
                <div className={`sb-note${cap === i ? ' on' : ''}`} key={c.n} aria-hidden={cap !== i}>
                  <span className="sb-note-n">{c.n}</span>
                  <div>
                    <h3>{c.title}</h3>
                    <p>{c.body}</p>
                  </div>
                </div>
              ))}
            </div>
            <ol className="sb-ind">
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

/* --------------------------------------------------------------- minis */

function MiniLedger() {
  return (
    <div className="sb-mini sb-mini-ledger">
      <div className="sb-mini-head">
        <b>Cash by app</b>
        <span className="sb-sync">
          <i />
          Synced
        </span>
      </div>
      {[
        ['Invoices', '12.4', 'L'],
        ['Cashbook', '3.8', 'L'],
        ['Payroll', '4.6', 'L'],
      ].map(([name, val, unit]) => (
        <div className="sb-mini-row" key={name}>
          <span>
            <i className="sb-appdot" />
            {name}
          </span>
          <b>
            ₹<span data-count={val} data-dec="1">{val}</span>
            {unit}
          </b>
        </div>
      ))}
      <div className="sb-mini-foot">
        <span>Group total</span>
        <b>
          ₹<span data-count="20.8" data-dec="1">20.8</span>L
        </b>
      </div>
    </div>
  )
}

function MiniCash() {
  return (
    <div className="sb-mini sb-mini-cash">
      <div className="sb-cap-row">
        <span className="sb-cap-ico">
          <Ico name="receipt" size={15} />
        </span>
        <div>
          <b>Receipt photo</b>
          <small>Cashbook · field team</small>
        </div>
        <span className="sb-ok">
          <Ico name="check" size={13} />
        </span>
      </div>
      <div className="sb-cap-link">
        <i />
      </div>
      <div className="sb-cap-row">
        <span className="sb-cap-ico is-soft">
          <Ico name="layers" size={15} />
        </span>
        <div>
          <b>Cash entry</b>
          <small>Review · ₹2,400</small>
        </div>
      </div>
      <div className="sb-cap-link">
        <i />
      </div>
      <div className="sb-cap-row is-end">
        <span className="sb-cap-ico is-dark">B.</span>
        <div>
          <b>SquadBooks</b>
          <small>Posted to the ledger</small>
        </div>
        <span className="sb-live-dot" />
      </div>
    </div>
  )
}

function MiniPeople() {
  return (
    <div className="sb-mini sb-mini-people">
      <div className="sb-att">
        <div className="sb-att-ring">
          <b>96%</b>
          <span>present</span>
        </div>
        <div className="sb-att-copy">
          <b>June attendance</b>
          <span>24 working days</span>
          <span className="sb-sync">
            <i />
            From Squad Attendance
          </span>
        </div>
      </div>
      <div className="sb-pay">
        <span>Salaries prepared</span>
        <b>₹4.62L</b>
      </div>
    </div>
  )
}

function MiniBots() {
  return (
    <div className="sb-mini sb-mini-bots">
      <div className="sb-bot-head">
        <span className="sb-spark">
          <Ico name="spark" size={12} />
        </span>
        <b>Squad Bots</b>
        <span className="sb-tag">AI</span>
      </div>
      <p className="sb-bub">Four invoices are overdue. Draft the reminders?</p>
      <p className="sb-bub is-me">Yes — keep it friendly.</p>
      <div className="sb-typing" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
    </div>
  )
}

function FeatureVisual({ kind }) {
  if (kind === 'ledger') return <MiniLedger />
  if (kind === 'cash') return <MiniCash />
  if (kind === 'people') return <MiniPeople />
  return <MiniBots />
}

/* ------------------------------------------------------------ brand mark */

function BrandMark({ /* static = no sway/drop (footer) */ isStatic = false, className = '' }) {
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
      className={`sb-brand${isStatic ? ' is-static' : ''}${className ? ` ${className}` : ''}`}
    >
      <span className="logo-drop sb-brand-drop">
        <span
          ref={tapRef}
          className="logo-tap sb-brand-tap"
          onAnimationEnd={(e) => {
            if (e.animationName === 'tapSwing') tapRef.current?.classList.remove('is-tapped')
          }}
        >
          <span className="logo-sway sb-brand-sway">
            {isStatic ? null : (
              <svg className="sb-brand-threads" aria-hidden="true">
                <line x1="50%" y1="0" x2="13%" y2="100%" />
                <line x1="50%" y1="0" x2="87%" y2="100%" />
              </svg>
            )}
            <span className="sb-brand-board">
              UpSquad
              <i className="sb-brand-dot" aria-hidden="true" />
            </span>
          </span>
        </span>
      </span>
    </a>
  )
}

/* ----------------------------------------------------------- ledger flow */

function FlowDot({ pathId, begin, dur = '3.8s' }) {
  return (
    <circle className="sb-lf-dot" r="3.6">
      <animateMotion dur={dur} begin={begin} repeatCount="indefinite">
        <mpath href={`#${pathId}`} />
      </animateMotion>
      <animate
        attributeName="opacity"
        dur={dur}
        begin={begin}
        repeatCount="indefinite"
        values="0;1;1;0"
        keyTimes="0;0.07;0.92;1"
      />
    </circle>
  )
}

function LedgerFlow() {
  return (
    <div className="sb-lf">
      <div className="sb-lf-canvas">
        <svg className="sb-lf-lines is-wide" viewBox="0 0 1200 660" fill="none" aria-hidden="true">
          {FLOW_PATHS.map((d, i) => (
            <path key={d} id={`sb-lf-p${i}`} d={d} className="sb-lf-path" />
          ))}
          {FLOW_PATHS.map((d, i) => (
            <g key={`dots-${d}`}>
              <FlowDot pathId={`sb-lf-p${i}`} begin={`${(i * 0.26).toFixed(2)}s`} />
              <FlowDot pathId={`sb-lf-p${i}`} begin={`${(1.9 + i * 0.26).toFixed(2)}s`} />
              <circle className="sb-lf-end" cx="780" cy={[255, 285, 315, 345, 375][i]} r="2.9" />
            </g>
          ))}
        </svg>

        <div className="sb-lf-sources">
          {FLOW_SOURCES.map((s) => (
            <article className="sb-lf-src" key={s.id} style={{ '--t': s.top }}>
              <span className={`sb-lf-ico is-${s.state}`}>
                <Ico name={s.icon} size={16} />
              </span>
              <div className="sb-lf-src-copy">
                <b>
                  <span className="sb-lf-name-full">{s.name}</span>
                  <span className="sb-lf-name-short">{s.short}</span>
                </b>
                <span>
                  <span className="sb-lf-meta-full">{s.meta}</span>
                  <span className="sb-lf-meta-short">{s.metaShort}</span>
                </span>
              </div>
              <i className={`sb-lf-state is-${s.state}`} aria-hidden="true" />
            </article>
          ))}
        </div>

        <div className="sb-lf-gap" aria-hidden="true">
          <svg className="sb-lf-lines is-compact" viewBox="0 0 60 310" fill="none">
            {FLOW_COMPACT_PATHS.map((d, i) => (
              <path key={d} id={`sb-lf-c${i}`} d={d} className="sb-lf-path" />
            ))}
            {FLOW_COMPACT_PATHS.map((d, i) => (
              <g key={`cdots-${d}`}>
                <FlowDot pathId={`sb-lf-c${i}`} begin={`${(i * 0.18).toFixed(2)}s`} dur="2.6s" />
                <FlowDot pathId={`sb-lf-c${i}`} begin={`${(1.3 + i * 0.18).toFixed(2)}s`} dur="2.6s" />
              </g>
            ))}
          </svg>
        </div>

        <div className="sb-lf-side">
        <article className="sb-lf-ledger">
          <div className="sb-lf-ledger-head">
            <span className="sb-lf-mark">B.</span>
            <b>SquadBooks</b>
            <span className="sb-lf-pill">
              <i aria-hidden="true" />
              Syncing
            </span>
          </div>
          <ul className="sb-lf-rows">
            {FLOW_ROWS.map((row) => (
              <li key={row.label}>
                <span>
                  <span className="sb-lf-row-full">{row.label}</span>
                  <span className="sb-lf-row-short">{row.short}</span>
                </span>
                <b>
                  <span className="sb-lf-count-full">{row.count}</span>
                  <span className="sb-lf-count-short">{row.countShort}</span>
                </b>
              </li>
            ))}
          </ul>
          <p className="sb-lf-total">
            <span className="sb-lf-total-full">1,284 entries posted this week</span>
            <span className="sb-lf-total-short">1,284 posted this week</span>
          </p>
        </article>

        <span className="sb-lf-live">
          <i aria-hidden="true" />
          <span className="sb-lf-live-full">Synced automatically once connected</span>
          <span className="sb-lf-live-short">Synced automatically</span>
        </span>
        </div>
      </div>
      <div className="sb-lf-foot">
        <ul className="sb-lf-legend">
          <li>
            <i className="is-live" aria-hidden="true" />
            Live
          </li>
          <li>
            <i className="is-soon" aria-hidden="true" />
            Explore with us
          </li>
          <li>
            <i className="is-plan" aria-hidden="true" />
            Planned
          </li>
        </ul>
        <p className="sb-lf-note">
          Illustrative data. Connections are confirmed during setup.
        </p>
      </div>
    </div>
  )
}

/* ----------------------------------------------------------------- page */

export default function AccountingSuiteLanding() {
  const root = useRef(null)
  const [group, setGroup] = useState('cash')
  const [scrolled, setScrolled] = useState(false)

  // Blur / lift reveals, number counts and the sticky navbar state.
  useEffect(() => {
    const el = root.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const revealNodes = Array.from(el.querySelectorAll('.sb-dz'))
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

    const counters = Array.from(el.querySelectorAll('[data-count]'))
    const countIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const node = entry.target
          countIo.unobserve(node)
          const target = parseFloat(node.dataset.count)
          const dec = parseInt(node.dataset.dec || '0', 10)
          if (Number.isNaN(target)) return
          const started = performance.now()
          const dur = 850
          const tick = (now) => {
            const t = Math.min(1, (now - started) / dur)
            const eased = 1 - Math.pow(1 - t, 3)
            node.textContent = (target * eased).toFixed(dec)
            if (t < 1) window.requestAnimationFrame(tick)
          }
          window.requestAnimationFrame(tick)
        })
      },
      { threshold: 0.5 },
    )
    counters.forEach((n) => countIo.observe(n))

    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
      countIo.disconnect()
    }
  }, [])

  const active = GROUPS.find((g) => g.id === group) || GROUPS[0]

  return (
    <div className="sb-root" ref={root}>
      <a className="sb-skip" href="#main">
        Skip to content
      </a>

      <header className={`sb-nav${scrolled ? ' scrolled' : ''}`}>
        <div className="sb-wrap sb-nav-inner">
          <BrandMark />
          <nav className="sb-nav-links" aria-label="SquadBooks navigation">
            <a href="#accountant">The accountant</a>
            <a href="#platform">The product</a>
            <a href="#apps">Connected apps</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="sb-nav-cta">
            <a className="sb-btn ghost" href="https://squadbooks.upsquadconnect.com/demo" target="_blank" rel="noreferrer">
              Try demo
            </a>
            <a className="sb-btn dark" href={wa()}>
              Book a call
            </a>
          </div>
        </div>
      </header>

      <main id="main">
        <div className="sb-top">
          <div className="sb-glow" aria-hidden="true" />
          <div className="sb-wrap">
            <header className="sb-hero">
              <span className="sb-badge sb-dz" style={{ transitionDelay: '.1s' }}>
                <span className="sb-badge-dot" aria-hidden="true" />
                SquadBooks <span className="sb-badge-sep">/</span> connected business apps
              </span>
              <h1 className="sb-h1 sb-dz" style={{ transitionDelay: '.22s' }}>
                SquadBooks at the core. Connect the apps you need.
              </h1>
              <p className="sb-b1 sb-hero-sub sb-dz" style={{ transitionDelay: '.34s' }}>
                SquadBooks is your main accounting software. Connect specialist apps for cash,
                inventory, payroll, customers and AI — choosing only what your business and industry
                need.
              </p>
              <div className="sb-ctas sb-dz" style={{ transitionDelay: '.46s' }}>
                <a className="sb-btn dark" href={wa()}>
                  Book a call
                </a>
                <a
                  className="sb-btn line"
                  href="https://squadbooks.upsquadconnect.com/demo"
                  target="_blank"
                  rel="noreferrer"
                >
                  Try SquadBooks demo
                  <Ico name="arrow" size={16} />
                  <span className="sb-vh">(opens in a new tab)</span>
                </a>
              </div>
              <span className="sb-hero-hint sb-dz" style={{ transitionDelay: '.6s' }}>
                <i aria-hidden="true" />
                Scroll
              </span>
            </header>
          </div>
        </div>

        {/* ----------------------------------------------- what's included */}
        <section className="sb-sec sb-human" id="accountant" aria-labelledby="sb-human-title">
          <div className="sb-wrap">
            <div className="sb-head">
              <div className="sb-dz">
                <TypeLabel text="Included with every subscription" />
                <h2 className="sb-h2" id="sb-human-title">
                  The books need software. They also need a person.
                </h2>
              </div>
              <p className="sb-b1 sb-dz" style={{ transitionDelay: '.1s' }}>
                The UpSquad accounting subscription pairs SquadBooks with a dedicated human
                accountant, so the entries get made, the GST gets filed and the month actually
                closes. The add-on apps come with it too.
              </p>
            </div>

            <div className="sb-human-grid">
              <article className="sb-hperson sb-dz">
                <span className="sb-human-pill">
                  <span className="sb-human-dot" aria-hidden="true" />
                  Human accountant · included
                </span>
                <h3>Your accountant is a person, not a ticket queue.</h3>
                <ul className="sb-human-list">
                  {HUMAN_POINTS.map((point) => (
                    <li key={point}>
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                      {point}
                    </li>
                  ))}
                </ul>
                <p className="sb-human-foot">
                  Pause or cancel anytime. The books, the files and the history stay yours.
                </p>
              </article>

              <article className="sb-hsuite sb-dz" style={{ transitionDelay: '.08s' }}>
                <span className="sb-human-pill is-dark">
                  <span className="sb-human-dot" aria-hidden="true" />
                  Accounting suite · included
                </span>
                <h3>SquadBooks at the core, with the apps around it.</h3>
                <div className="sb-hsuite-core">
                  <span className="sb-hsuite-mark" aria-hidden="true">
                    S
                  </span>
                  <div className="sb-hsuite-copy">
                    <b>SquadBooks</b>
                    <span>Books, invoices, ledgers and reports — the main app</span>
                  </div>
                  <em>Core</em>
                </div>
                <ul className="sb-hsuite-apps">
                  {SUITE_ADDONS.map((app) => (
                    <li key={app}>+ {app}</li>
                  ))}
                </ul>
                <p className="sb-human-foot">
                  Switch on only the add-ons your business needs. Everything posts into the same
                  ledger.
                </p>
              </article>
            </div>

            <div className="sb-byo sb-dz" style={{ transitionDelay: '.12s' }}>
              <div>
                <h3>Already on your own accounting software?</h3>
                <p>
                  Keep it. We&rsquo;ll assign an accountant who already works in{' '}
                  <b>TallyPrime, Zoho Books, QuickBooks, Vyapar, BUSY, Marg ERP</b> or your own
                  custom build — no migration to anything new.
                </p>
              </div>
              <a
                className="sb-btn dark"
                href={waOwnSoftware()}
                target="_blank"
                rel="noreferrer"
              >
                Ask about your software
                <Ico name="right" size={16} />
              </a>
            </div>
          </div>
        </section>

        <CoreScene />

        {/* -------------------------------------------------------- ledger */}
        <section className="sb-sec sb-lf-sec" id="ledger">
          <div className="sb-wrap">
            <div className="sb-head">
              <div className="sb-dz" data-dz>
                <TypeLabel text="How it connects" />
                <h2 className="sb-h2">Every source lands in one ledger.</h2>
              </div>
              <p className="sb-b1 sb-dz" data-dz style={{ transitionDelay: '.1s' }}>
                Cash entries, stock movements and payroll arrive in SquadBooks as journal-ready
                entries — no re-typing and no month-end clean-up.
              </p>
            </div>

            <div className="sb-dz" data-dz>
              <LedgerFlow />
            </div>
          </div>
        </section>

        {/* --------------------------------------------------- choose work */}
        <section className="sb-sec sb-work-sec" id="apps">
          <div className="sb-wrap">
            <div className="sb-work sb-dz" data-dz>
              <div className="sb-work-left">
                <TypeLabel text="Build your setup" />
                <h2 className="sb-h2">Choose the work that needs help.</h2>
                <p className="sb-b1 sb-work-lede">
                  Accounting stays in SquadBooks. Pick the area that needs help and add the app that
                  handles it — only the ones your business actually uses.
                </p>

                <div className="sb-work-menu" role="tablist" aria-label="App categories">
                  {GROUPS.map((g) => {
                    const on = group === g.id
                    return (
                      <button
                        type="button"
                        role="tab"
                        id={`tab-${g.id}`}
                        key={g.id}
                        aria-selected={on}
                        aria-controls={`panel-${g.id}`}
                        className={`sb-work-tab${on ? ' on' : ''}`}
                        onClick={() => setGroup(g.id)}
                      >
                        <span className="sb-work-tab-ico">
                          <Ico name={GROUP_ICONS[g.id]} size={17} />
                        </span>
                        <span className="sb-work-tab-body">
                          <b>{g.label}</b>
                          {on ? <span className="sb-work-tab-intro">{g.intro}</span> : null}
                        </span>
                        <span className="sb-work-tab-count">
                          {g.apps.length} {g.apps.length === 1 ? 'app' : 'apps'}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="sb-work-right">
                <div
                  className="sb-work-win"
                  role="tabpanel"
                  id={`panel-${active.id}`}
                  aria-labelledby={`tab-${active.id}`}
                  key={active.id}
                >
                  <div className="sb-work-bar">
                    <span className="sb-work-crumb">
                      <span className="sb-work-mark" aria-hidden="true">
                        B.
                      </span>
                      SquadBooks <span className="sb-work-sep">/</span>
                      <span className="sb-work-crumb-rest">Connected apps</span>
                    </span>
                    <span className="sb-work-state">Preview</span>
                  </div>

                  <div className="sb-work-inner">
                    <div className="sb-work-top">
                      <div>
                        <span className="sb-work-eyebrow">
                          {active.n} / {active.label}
                        </span>
                        <h3>{active.title}</h3>
                      </div>
                      <span className="sb-work-search">
                        <Ico name="search" size={12} />
                        Search apps
                        <kbd>⌘K</kbd>
                      </span>
                    </div>

                    <ul className="sb-work-apps">
                      {active.apps.map((id) => {
                        const app = APPS[id]
                        return (
                          <li className="sb-work-app" key={app.name}>
                            <span className={`sb-work-app-ico is-${app.state}`}>
                              <Ico name={app.icon} size={16} />
                            </span>
                            <div className="sb-work-app-copy">
                              <div className="sb-work-app-top">
                                <b>{app.name}</b>
                                <Status state={app.state}>{app.status}</Status>
                              </div>
                              <p>{app.desc}</p>
                              <div className="sb-work-app-meta">
                                <PlatformChips app={app} />
                                <span className="sb-work-links">
                                  {(app.demo || []).map(([label, href]) => (
                                    <a href={href} target="_blank" rel="noreferrer" key={href}>
                                      {label}
                                    </a>
                                  ))}
                                  <a
                                    href={app.url}
                                    {...(app.url.startsWith('http')
                                      ? { target: '_blank', rel: 'noreferrer' }
                                      : {})}
                                  >
                                    {app.linkLabel || 'Explore app'}
                                    <Ico name="arrow" size={12} />
                                  </a>
                                </span>
                              </div>
                              {app.note ? <p className="sb-work-app-note">{app.note}</p> : null}
                            </div>
                          </li>
                        )
                      })}
                    </ul>

                    <div className="sb-work-flow">
                      <span className="sb-work-flow-label">How it runs</span>
                      <ol>
                        {active.flow.map(([label, owner], i) => (
                          <li key={label}>
                            <span className="sb-work-flow-n">{`0${i + 1}`}</span>
                            <span className="sb-work-flow-t">
                              <b>{label}</b>
                              <small>{owner}</small>
                            </span>
                            {i < active.flow.length - 1 ? (
                              <span className="sb-work-flow-arrow" aria-hidden="true">
                                →
                              </span>
                            ) : null}
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="sb-work-foot">
                      <span className="sb-sync">
                        <i />
                        Posts to SquadBooks
                      </span>
                      <span>Connection confirmed during setup</span>
                    </div>
                  </div>
                </div>

                <div className="sb-work-bubble">
                  <span className="sb-work-bot" aria-hidden="true">
                    <Ico name="spark" size={14} />
                  </span>
                  <p>Connect it once — entries land in the ledger.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------ product */}
        <section className="sb-sec" id="platform">
          <div className="sb-wrap">
            <div className="sb-head">
              <div className="sb-dz" data-dz>
                <TypeLabel text="The product" />
                <h2 className="sb-h2">One accounting core. Every app around it.</h2>
              </div>
              <p className="sb-b1 sb-dz" data-dz style={{ transitionDelay: '.1s' }}>
                Keep accounting in SquadBooks and add the specialist tools your business actually
                needs. Each app posts back into the same ledger.
              </p>
            </div>

            <div className="sb-feats">
              {FEATURES.map((f, i) => (
                <article className="sb-feat sb-dz" data-dz key={f.key} style={{ transitionDelay: `${i * 0.06}s` }}>
                  <div className="sb-feat-visual">
                    <FeatureVisual kind={f.key} />
                  </div>
                  <div className="sb-feat-copy">
                    <h3>{f.title}</h3>
                    <p>{f.body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------- glance */}
        <section className="sb-sec">
          <div className="sb-wrap">
            <div className="sb-glance">
              {GLANCE.map((g, i) => (
                <div className="sb-glance-item sb-dz" data-dz key={g.label} style={{ transitionDelay: `${i * 0.08}s` }}>
                  <b className="sb-glance-num">
                    <span data-count={g.value}>{g.value}</span>
                  </b>
                  <span className="sb-glance-label">{g.label}</span>
                  <p>{g.note}</p>
                </div>
              ))}
            </div>
            <div className="sb-quote sb-dz" data-dz>
              <p>
                “Start with your books. Add the apps that remove the most manual work, then connect
                them where it makes sense.”
              </p>
              <span className="sb-quote-by">
                <span className="sb-org-mark sm">U</span>
                UpSquad · SquadBooks team
              </span>
            </div>
          </div>
        </section>

        {/* ----------------------------------------------------------- cta */}
        <section className="sb-cta-wrap" id="contact">
          <div className="sb-wrap">
            <div className="sb-cta">
              <div className="sb-cta-inner">
                <TypeLabel text="Let’s design your setup" />
                <h2 className="sb-h2">
                  Your books, connected.
                  <br />
                  Your business, in focus.
                </h2>
                <p className="sb-b1">
                  Tell us how you work today. We’ll suggest a sensible starting point and explain
                  which connections are available or planned.
                </p>
                <div className="sb-ctas">
                  <a className="sb-btn dark" href={wa()}>
                    Plan my setup on WhatsApp
                  </a>
                  <a className="sb-btn line" href="mailto:hello@upsquadconnect.com">
                    hello@upsquadconnect.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="sb-footer">
        <div className="sb-wrap sb-footer-inner">
          <div className="sb-footer-brand">
            <BrandMark isStatic />
            <p>SquadBooks and connected apps, by UpSquad.</p>
          </div>
          <nav aria-label="Footer">
            <a href="/squadsuite/">SquadSuite</a>
            <a href="/privacy-policy/">Privacy</a>
            <a href="mailto:hello@upsquadconnect.com">Contact</a>
          </nav>
        </div>
      </footer>
    </div>
  )
}
