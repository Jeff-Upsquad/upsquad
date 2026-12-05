// Copy for /partner-program/explainer/ — the deck used while talking to
// potential partners. Written from the talent's side of the table: what they
// get, what they commit, and when they are paid. The customer-facing version
// of the same ideas lives on /customers/creative-services-explainer/.

// The deck. One entry = one section in page view = one slide in presentation
// mode. `kind` selects the layout in PartnerProgramExplainer.jsx and `builds`
// is how many click-to-reveal steps that slide has (the elements themselves
// are tagged with `at={n}` in the component).
export const SLIDES = [
  {
    id: 'overview',
    kind: 'hero',
    builds: 1,
    nav: 'Overview',
    eyebrow: 'Partner Program',
    title: 'Partner Program',
    lede:
      'Work with clients UpSquad brings you — as an ongoing subscription or a one-time assignment. We handle the selling, the coordination and the payouts. You do the work.',
    meta: ['For freelancers of every role', 'Paid every month', 'No fee to create a profile'],
    entries: [
      { target: 'hourly', label: 'Subscription', hint: 'Ongoing · monthly pay' },
      { target: 'assignments', label: 'Assignments', hint: 'One-time · per project' },
    ],
    video: {
      kicker: 'Watch the introduction',
      title: 'See how the Partner Program works.',
      lede: 'A quick walkthrough of the two ways to work, what UpSquad handles, and how you get paid.',
      caption: 'UpSquad Partner Program',
    },
  },
  {
    id: 'how',
    kind: 'how',
    builds: 2,
    step: '01',
    nav: 'How it works',
    eyebrow: 'How the Partner Program works',
    title: 'You do the work. We do the rest.',
    lede:
      'You’re assigned one or more clients and work with them regularly — on your own virtual office hours, with guaranteed monthly pay. Everything else is on us.',
    youGet: {
      label: 'What you get',
      items: [
        {
          title: 'Assigned clients, ongoing',
          desc: 'You’re assigned one or more clients and work with them regularly — steady relationships, not one-off projects.',
          icon: 'clients',
        },
        {
          title: 'Your own virtual office hours',
          desc: 'Set the days and hours that suit you. Full-time or part-time — your call.',
          icon: 'hours',
          info: true,
        },
        {
          title: 'Paid every month',
          desc: 'A guaranteed monthly payment for each client assigned — no chasing invoices.',
          icon: 'paid',
        },
        {
          title: 'Just focus on your craft',
          desc: 'Do your best work — that’s it. A dedicated Squad Manager handles the clients.',
          icon: 'craft',
        },
        {
          title: 'Never locked in',
          desc: 'Quit or switch clients anytime. No contracts, no lock-ins — you stay in control.',
          icon: 'unlocked',
        },
      ],
    },
    weHandle: {
      label: 'What UpSquad handles',
      items: [
        {
          title: 'Sales & lead generation',
          desc: 'We find and close clients — you never have to pitch.',
          icon: 'sales',
        },
        {
          title: 'Marketing & branding',
          desc: 'We promote your skills to the right audience.',
          icon: 'marketing',
        },
        {
          title: 'Client support',
          desc: 'We handle all communication, revisions and feedback loops.',
          icon: 'support',
        },
        {
          title: 'Payments & invoicing',
          desc: 'We invoice the client and run your payout every month.',
          icon: 'payments',
        },
        {
          title: 'Squad Manager',
          desc: 'A dedicated manager coordinates with clients on your behalf.',
          icon: 'manager',
        },
      ],
    },
  },
  {
    id: 'modes',
    kind: 'modes',
    builds: 3,
    step: '02',
    nav: 'Two ways',
    eyebrow: 'The two modes',
    title: 'Two ways to work.',
    lede:
      'Every Partner Program engagement is one of two things. Same platform, same monthly payouts — different commitment.',
    subTypes: {
      label: 'Subscription comes in two types',
      items: [
        {
          id: 'hourly',
          target: 'hourly',
          title: 'Hourly subscription',
          desc: 'A client books 1–8 hours of your working day, every day.',
        },
        {
          id: 'output',
          target: 'output',
          title: 'Output-based subscription',
          desc: 'A fixed set of deliverables at a fixed monthly price.',
        },
      ],
    },
    cards: [
      {
        id: 'subscription',
        index: '01',
        tag: 'Ongoing',
        title: 'Subscription',
        desc:
          'A client subscribes to your time. You work with them on an agreed number of hours per day — or on a fixed set of deliverables — and get paid every month.',
        facts: ['Hourly plan', 'Output-based plan', 'Same client, every month'],
        target: 'hourly',
        cta: 'How subscriptions work',
        mini: 'repeat',
        miniLabel: 'The same client, every week',
      },
      {
        id: 'assignment',
        index: '02',
        tag: 'One-time',
        title: 'Assignment',
        desc:
          'A single project with a fixed scope, price and deadline. You quote, deliver, and the payment is released once the client approves the work.',
        facts: ['Fixed scope & price', 'Your own timeline', 'Paid per project'],
        target: 'assignments',
        cta: 'How assignments work',
        mini: 'once',
        miniLabel: 'Brief in, delivered once',
      },
    ],
  },
  {
    id: 'hourly',
    kind: 'hourly',
    builds: 2,
    step: '03',
    nav: 'Subscription',
    eyebrow: 'Subscription · Hourly',
    title: 'A client books your hours.',
    lede:
      'The client picks a plan — one, two, four, six or eight working hours per day. Those hours are reserved for them, every working day.',
    points: [
      'Any work that fits your skill set — posters, branding, decks, video.',
      'Unlimited requests and revisions within the plan’s hours.',
      'The same hours every month — payout is monthly.',
    ],
    note:
      'Amounts are indicative for one client. Your actual pay depends on your profile, experience and the client’s plan.',
  },
  {
    id: 'output',
    kind: 'output',
    builds: 3,
    step: '04',
    eyebrow: 'Subscription · Output',
    title: 'Or a fixed set of deliverables.',
    lede:
      'When a client’s needs are predictable, the subscription is built around output instead of hours — an agreed quantity, an agreed scope, a fixed monthly price.',
    points: [
      'Only the task types in your agreed scope — not unlimited work.',
      'Quantity, scope and price are fixed before you start.',
      'Paid every month, like any other subscription.',
    ],
    callout: {
      title: 'Hourly vs output',
      body:
        'On an hourly plan the client can request any work within your skill set. On an output plan you only deliver what the subscription lists.',
    },
    note: 'Every output subscription is quoted around the client’s needs.',
  },
  {
    id: 'assignments',
    kind: 'assignment',
    builds: 2,
    step: '05',
    nav: 'Assignments',
    eyebrow: 'Assignments',
    title: 'One-time projects, one-time payout.',
    lede:
      'A brief comes in with a defined scope and deadline. You quote, you deliver, and the payment is released when the client approves the work.',
    flow: [
      { n: '01', title: 'Brief', desc: 'The client describes the work, the deadline and the budget.' },
      { n: '02', title: 'Quote', desc: 'You price the project from the brief.' },
      { n: '03', title: 'Pick', desc: 'The client reviews proposals and picks you.' },
      { n: '04', title: 'Deliver', desc: 'You complete the work to the agreed scope.' },
      { n: '05', title: 'Paid', desc: 'Payment is released once the work is delivered.' },
    ],
    points: [
      'Fixed scope, fixed price, fixed deadline — agreed before you start.',
      'No hours committed. Take assignments around your other work.',
    ],
    note: 'One payout per assignment, cleared in the monthly run.',
  },
  {
    id: 'squads',
    kind: 'squads',
    builds: 2,
    step: '06',
    nav: 'Squads & roles',
    eyebrow: 'Where your skills fit',
    title: 'Explore all six squads and roles.',
    lede:
      'Find where your skills fit across all our service offerings — for ongoing subscriptions and one-time assignments.',
    note:
      'Open squads are taking partners now. Waitlisted squads open as we launch more services.',
  },
  {
    id: 'payments',
    kind: 'payments',
    builds: 2,
    step: '07',
    nav: 'Payments',
    eyebrow: 'Payments',
    title: 'How the payment reaches you.',
    lede:
      'Clients pay UpSquad for the work. UpSquad pays you once a month, for everything you earned that month — no invoices, no chasing.',
    path: [
      { label: 'Client', hint: 'Pays UpSquad' },
      { label: 'UpSquad', hint: 'Bills and collects' },
      { label: 'You', hint: 'Paid monthly' },
    ],
    cycle: [
      { label: 'This month', caption: 'You deliver the work' },
      { label: 'Month closes', caption: 'UpSquad confirms it' },
      { label: 'Next month', caption: 'Payout cleared' },
    ],
    points: [
      'Subscriptions are paid monthly, for each client you’re assigned to.',
      'Assignments are paid in the same monthly run, once the work is delivered.',
      'No fee to create a profile — and nothing to invoice.',
    ],
    note: 'One payout run per month, so everything you earned that month lands together.',
  },
  {
    id: 'jobs',
    kind: 'jobs',
    builds: 2,
    step: '08',
    nav: 'Jobs',
    eyebrow: 'Jobs',
    tag: 'Not part of the Partner Program',
    title: 'Looking for a job instead?',
    lede:
      'Jobs is a separate track from the Partner Program. Create a profile and businesses hiring through UpSquad can see it, send you an offer, and we manage the process through to joining.',
    points: [
      'Create a profile — free, and visible to businesses hiring through UpSquad.',
      'Get offers — hiring businesses review your profile and send you an offer.',
      'We manage it — screening, interviews and the offer, all through UpSquad.',
    ],
    feeBadge: 'After your first salary',
    fees: [
      { label: 'Salary below ₹20,000', amount: '₹3,000' },
      { label: 'Salary above ₹20,000', amount: '₹5,000' },
    ],
    feeNote: 'Pay once you’re placed and have received your first salary — in one go, or as ₹1,000 EMIs.',
    feeFoot: 'Nothing to pay to create a profile.',
  },
  {
    id: 'part-time',
    kind: 'part-time',
    builds: 2,
    step: '09',
    nav: 'Part-time',
    eyebrow: 'Already working?',
    title: 'Partner on the side.',
    lede:
      'You don’t have to leave your job. Join the Partner Program part-time, on the hours you can actually spare, and we’ll only match you with clients that fit around them.',
    points: [
      'Pick your daily hours — from a single hour a day upwards.',
      'Same clients, same monthly payout — just fewer hours.',
      'Set the window that suits you: early mornings, evenings or weekends.',
    ],
    facts: [
      { label: 'Commitment', value: 'From 1 hour a day' },
      { label: 'Clients', value: 'Matched to your hours' },
      { label: 'Payout', value: 'Monthly, as usual' },
    ],
    note: 'The same plans apply — 1, 2, 4, 6 or 8 hours a day.',
  },
  {
    id: 'join',
    kind: 'join',
    builds: 2,
    step: '10',
    nav: 'Get started',
    eyebrow: 'Get started',
    title: 'Create your profile once.',
    lede:
      'Sign up, add your skills and portfolio, and we’ll match you with clients. Partner Program access is selective — profiles are reviewed first.',
    facts: ['No fee to create a profile', 'Payouts are monthly', 'No commitment beyond your plan'],
    note: 'Questions before you sign up? Message us on WhatsApp.',
  },
]

// Clients buy working hours per day. Payouts are indicative per client and
// mirror the plans shown on /partner-program/general/.
export const HOURLY_PLANS = [
  { hours: 1, pay: 5000, name: 'Starter' },
  { hours: 2, pay: 15000, name: 'Basic' },
  { hours: 4, pay: 20000, name: 'Plus' },
  { hours: 6, pay: 30000, name: 'Pro' },
  { hours: 8, pay: 40000, name: 'Full-time' },
]

// Output subscriptions are quoted from quantity, not hours. The board shows
// how a recurring scope adds up over a month.
export const OUTPUT_EXAMPLES = [
  {
    id: 'posters',
    label: '5 posters a day',
    deliverable: '5 social posters',
    frequency: 'Per working day',
    volume: '≈ 110',
    unit: 'posters / month',
  },
  {
    id: 'reels',
    label: '3 reels a week',
    deliverable: '3 short-form reels',
    frequency: 'Per week',
    volume: '≈ 13',
    unit: 'reels / month',
  },
  {
    id: 'mix',
    label: '8 posts + 2 reels a week',
    deliverable: '8 posts + 2 reels',
    frequency: 'Per week',
    volume: '≈ 43',
    unit: 'pieces / month',
  },
  {
    id: 'custom',
    label: 'A custom mix',
    deliverable: 'Your agreed mix',
    frequency: 'As agreed',
    volume: 'Custom',
    unit: 'scope & price',
  },
]
