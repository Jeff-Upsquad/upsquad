// Dummy data for the SquadHire interactive demo (/partner-program/squadhire-demo/).
// Mirrors the real sign-up intent/category model and the talent-side offer
// lifecycle: sent → negotiating → final counteroffer → accepted / declined.

export const DEMO_USER = {
  firstName: 'Ananya',
  lastName: 'Rao',
  email: 'ananya.rao@example.com',
  phone: '+91 98765 43210',
  city: 'Bengaluru, Karnataka',
  headline: 'Graphic Designer & Video Editor',
  initials: 'AR',
}

export const SIGNUP_INTENTS = [
  {
    value: 'jobs',
    index: '01',
    title: 'Jobs',
    description: 'Find a full-time or part-time role that fits your skills.',
  },
  {
    value: 'partner',
    index: '02',
    title: 'Partner Program',
    description: 'Work with businesses on projects, assignments and subscriptions.',
  },
  {
    value: 'both',
    index: '03',
    title: 'Both',
    description: 'Explore jobs and join the Partner Program.',
  },
]

export const SQUADS = [
  {
    id: 'content-creation',
    emoji: '🎬',
    name: 'Content Creation Squad',
    categories: [
      { value: 'designer', label: 'Designer' },
      { value: 'video-editor', label: 'Video Editor' },
      { value: 'creative-director', label: 'Creative Director' },
      { value: 'copy-content-writer', label: 'Copy / Content Writer' },
      { value: 'social-media-manager', label: 'Social Media Manager' },
    ],
  },
  {
    id: 'marketing',
    emoji: '📣',
    name: 'Marketing Squad',
    categories: [
      { value: 'ads-specialist', label: 'Ads Specialist' },
      { value: 'seo-specialist', label: 'SEO Specialist' },
      { value: 'social-media-creator', label: 'Social Media Creator' },
    ],
  },
  {
    id: 'accounts-finance',
    emoji: '📊',
    name: 'Accounts & Finance Squad',
    categories: [
      { value: 'accountant', label: 'Accountant' },
      { value: 'gst-experts', label: 'GST Expert' },
    ],
  },
  {
    id: 'sales',
    emoji: '💼',
    name: 'Sales Squad',
    categories: [
      { value: 'sales-executive', label: 'Sales Executive' },
      { value: 'business-development', label: 'Business Development' },
    ],
  },
]

export const CATEGORY_LABELS = Object.fromEntries(
  SQUADS.flatMap((squad) => squad.categories.map((c) => [c.value, c.label])),
)

// Basic profile sections. Values are seeded so the demo feels like a real,
// half-finished profile; the form is editable and saving completes it.
export const BASIC_PROFILE = {
  completion: 60,
  sections: [
    {
      id: 'basic_details',
      title: 'Basic Details',
      description: 'Name, age and gender.',
      fields: [
        { key: 'firstName', label: 'First name', value: 'Ananya' },
        { key: 'lastName', label: 'Last name', value: 'Rao' },
        { key: 'dob', label: 'Date of birth', type: 'date', value: '1997-04-18' },
        { key: 'gender', label: 'Gender', value: 'Female', options: ['Female', 'Male', 'Prefer not to say'] },
      ],
    },
    {
      id: 'language',
      title: 'Language',
      description: 'Languages you work in.',
      fields: [
        { key: 'languages', label: 'Languages spoken', value: 'English, Hindi, Kannada' },
      ],
    },
    {
      id: 'address',
      title: 'Address',
      description: 'Where you’re based.',
      fields: [
        { key: 'city', label: 'City', value: 'Bengaluru' },
        { key: 'state', label: 'State', value: 'Karnataka' },
        { key: 'pin', label: 'PIN code', value: '560001' },
        { key: 'country', label: 'Country', value: 'India' },
      ],
    },
    {
      id: 'education',
      title: 'Education & Courses',
      description: 'Your highest qualification and relevant courses.',
      fields: [
        { key: 'qualification', label: 'Highest qualification', value: 'B.Des, Visual Communication' },
        { key: 'institution', label: 'Institution', value: 'Srishti Institute of Art, Design & Technology' },
        { key: 'year', label: 'Year of completion', value: '2019' },
      ],
    },
    {
      id: 'experience',
      title: 'Experience',
      description: 'The roles behind your craft.',
      fields: [
        { key: 'years', label: 'Total experience', value: '4 years' },
        { key: 'recentRole', label: 'Most recent role', value: 'Senior Graphic Designer · Lumen Studio' },
        { key: 'period', label: 'Period', value: '2021 – 2025' },
      ],
    },
    {
      id: 'job_preference',
      title: 'Jobs Preference',
      description: 'What you want from a full-time or part-time role.',
      fields: [
        { key: 'availability', label: 'Availability', value: 'Part-time', options: ['Full-time', 'Part-time', 'Both'] },
        { key: 'jobType', label: 'Job type', value: 'Remote', options: ['Remote', 'Office', 'Hybrid', 'Field'] },
        { key: 'expectedSalary', label: 'Expected salary (₹ / month)', value: '45,000' },
      ],
    },
    {
      id: 'freelance_preference',
      title: 'Assignment Preference',
      description: 'How you take on one-off projects.',
      fields: [
        { key: 'assignmentAvailability', label: 'Available for assignments', value: 'Yes' },
        { key: 'hourlyRate', label: 'Starting rate (₹ / hour)', value: '900' },
      ],
    },
    {
      id: 'partner_program_preference',
      title: 'Subscription Preference',
      description: 'The kind of subscription work you want.',
      fields: [
        { key: 'partnerWork', label: 'Open to', value: 'Subscriptions + Jobs', options: ['Subscriptions', 'Assignments', 'Jobs', 'Subscriptions + Jobs'] },
        { key: 'dailyHours', label: 'Hours per day', value: '4 hours' },
      ],
    },
    {
      id: 'profile_picture',
      title: 'Profile Picture',
      description: 'A clear photo that represents you.',
      fields: [{ key: 'photo', label: 'Profile photo', value: 'Ananya-Rao.jpg', readOnly: true }],
    },
    {
      id: 'id_proofs',
      title: 'ID Proofs',
      description: 'Optional now — needed before you join a client.',
      fields: [
        { key: 'aadhaar', label: 'Aadhaar', value: 'Not uploaded', readOnly: true },
        { key: 'pan', label: 'PAN', value: 'Not uploaded', readOnly: true },
      ],
    },
    {
      id: 'bank_account',
      title: 'Bank Account',
      description: 'Where your payouts land.',
      fields: [
        { key: 'holder', label: 'Account holder', value: 'Ananya Rao' },
        { key: 'bank', label: 'Bank name', value: 'HDFC Bank' },
        { key: 'account', label: 'Account number', value: '••••••4821' },
        { key: 'ifsc', label: 'IFSC', value: 'HDFC0001234' },
      ],
    },
    {
      id: 'resume',
      title: 'Resume',
      description: 'PDF, updated recently.',
      fields: [{ key: 'resume', label: 'Resume', value: 'Ananya-Rao-Resume.pdf', readOnly: true }],
    },
  ],
}

export const INITIAL_JOB_PROFILES = [
  {
    id: 'jp-1',
    title: 'Graphic Designer',
    category: 'Designer',
    experience: '3–5 years',
    type: 'Remote · Full-time',
    salary: '₹45,000 / month',
    status: 'live',
    statusLabel: 'Live',
    updated: 'Updated 2 days ago',
    summary: 'Brand systems, social creatives, decks and packaging for D2C brands.',
  },
  {
    id: 'jp-2',
    title: 'Video Editor',
    category: 'Video Editor',
    experience: '2–3 years',
    type: 'Remote · Part-time',
    salary: '₹25,000 / month',
    status: 'submitted',
    statusLabel: 'Under review',
    updated: 'Submitted yesterday',
    summary: 'Short-form reels, YouTube edits and product films.',
  },
]

export const INITIAL_JOBS = [
  {
    id: 'job-1',
    role: 'Product Designer',
    business: 'Nova Labs',
    employment: 'Full-time',
    workMode: 'Hybrid',
    location: 'Bengaluru',
    package: '₹55,000 / month',
    joinBy: '15 Jan 2027',
    openings: 1,
    description:
      'Design the product surface — flows, components and the design system — with a small team shipping weekly. You will pair with product and engineering from brief to ship.',
    stage: 'new',
    industry: 'Consumer technology',
    about: 'Nova Labs builds small consumer devices and the software that makes them feel simple. A team of 30, shipping weekly.',
    locationDetails: '3rd floor, Indiranagar, Bengaluru — hybrid, three days in the studio.',
    packageNotes: 'ESOPs after 12 months. Health cover for you and a dependent.',
    skills: ['Figma', 'Design systems', 'Prototyping', 'User research'],
  },
  {
    id: 'job-2',
    role: 'Video Editor',
    business: 'Bloom Media',
    employment: 'Part-time',
    workMode: 'Remote',
    location: 'Anywhere in India',
    package: '₹50,000 / month',
    joinBy: '31 Jan 2027',
    openings: 2,
    description:
      'Edit reels and long-form for a creator-led media brand. Two days a week, remote, with a steady publishing calendar.',
    stage: 'new',
    industry: 'Media & publishing',
    about: 'Bloom Media runs a creator-led channel about food and travel, with 2.4M followers across platforms.',
    locationDetails: 'Fully remote. Two days a week, publishing calendar shared a month ahead.',
    packageNotes: 'Paid monthly. Equipment stipend after probation.',
    skills: ['Premiere Pro', 'Short-form editing', 'Motion graphics'],
  },
  {
    id: 'job-3',
    role: 'Graphic Designer',
    business: 'Squad Creative',
    employment: 'Full-time',
    workMode: 'Remote',
    location: 'Remote',
    package: '₹52,000 / month',
    joinBy: '1 Feb 2027',
    openings: 1,
    description: 'Brand and campaign design across social, packaging and launch films for D2C clients.',
    stage: 'accepted',
    industry: 'Design & branding',
    about: 'Squad Creative is a brand studio working with D2C clients across food, beauty and fashion.',
    locationDetails: 'Remote, with optional studio days in Bengaluru.',
    packageNotes: '60-day notice, 90-day probation.',
    skills: ['Brand design', 'Packaging', 'Illustration'],
  },
]

export const INITIAL_OPPORTUNITIES = [
  {
    id: 'op-1',
    brand: 'Squad Creative Studio',
    type: 'subscription',
    title: 'Social Media Designer',
    plan: 'Monthly subscription',
    priceLabel: '₹15,000 / month',
    priceAmount: 15000,
    note: 'Ongoing social media design for a D2C skincare brand. Your hours are yours to schedule.',
    businessNature: 'Skincare & personal care',
    about: 'A D2C skincare brand selling through its own site and 120+ retail counters. Small team, fast launches.',
    location: 'Kochi, Kerala',
    dailyCommitment: '2 hrs/day',
    weeklyTotal: '10 hrs/week',
    monthlyTotal: '40 hrs/month',
    workingDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    hours: '2 hours a day · 5 days a week · Mon–Fri',
    deliverables:
      '12 social posts and 4 stories a month — Reels covers, carousels and offer creatives for launches and festive sales.',
    deliverableItems: [
      { label: '12 social posts', description: 'carousels, static and offer creatives' },
      { label: '4 stories a month', description: 'launch and festive drops' },
      { label: 'Editable source files', description: 'Figma or Adobe' },
      { label: 'Two rounds of revisions', description: 'per asset batch' },
    ],
    requirements: 'Figma or Photoshop, a strong eye for type, and experience with D2C beauty brands.',
    languages: ['English', 'Malayalam'],
    match: {
      countries: [{ label: 'India', matched: true }],
      regions: [{ label: 'Kerala', matched: true }],
      languages: [
        { label: 'English', matched: true },
        { label: 'Malayalam', matched: false },
      ],
    },
    additional: [
      {
        label: 'Tools',
        items: [
          { label: 'Figma', matched: true },
          { label: 'Adobe Photoshop', matched: false },
        ],
      },
      {
        label: 'Skill sets',
        items: [{ label: 'Social media design', matched: true }],
      },
    ],
    clientLinks: [
      { label: 'Website', url: 'https://example.com' },
      { label: 'Instagram', url: 'https://www.instagram.com/' },
    ],
    expiresInDays: 3,
    bidsLeft: 3,
    time: '2 hours ago',
    status: 'pending',
  },
  {
    id: 'op-2',
    brand: 'Cocoa Tree Chocolates',
    type: 'assignment',
    title: 'Festive campaign — 12 posters',
    plan: '1 week',
    priceLabel: '₹18,000 fixed',
    priceAmount: 18000,
    note: 'A festive campaign with a fixed scope and deadline. Quote, deliver, get paid.',
    businessNature: 'Food & beverages',
    about: 'Small-batch chocolate makers using Idukki cocoa, selling online and through cafés across Kerala.',
    location: 'Kochi, Kerala',
    dailyCommitment: '~4 hrs/day',
    weeklyTotal: '20 hrs/week',
    monthlyTotal: 'One-time',
    workingDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    hours: 'One-time · about 20 hours total',
    deliverables:
      '12 festive campaign posters — Christmas dark-chocolate range, for Instagram and in-store screens.',
    deliverableItems: [
      { label: '12 campaign posters', description: 'feed and story sizes' },
      { label: 'Malayalam headline versions', description: 'print-ready' },
    ],
    requirements: 'Brand-consistent layout, Malayalam headline versions, print-ready files.',
    languages: ['English', 'Malayalam'],
    match: {
      countries: [{ label: 'India', matched: true }],
      regions: [{ label: 'Kerala', matched: true }],
      languages: [
        { label: 'English', matched: true },
        { label: 'Malayalam', matched: false },
      ],
    },
    additional: [
      {
        label: 'Software',
        items: [
          { label: 'Adobe Illustrator', matched: true },
          { label: 'Adobe InDesign', matched: false },
        ],
      },
    ],
    clientLinks: [{ label: 'Website', url: 'https://example.com' }],
    assignment: { start: '5 Dec 2026', deadline: '12 Dec 2026', duration: '1 week' },
    expiresInDays: 2,
    bidsLeft: 3,
    time: 'Yesterday',
    status: 'pending',
  },
  {
    id: 'op-3',
    brand: 'Nova Labs',
    type: 'assignment',
    title: 'Product launch reel set',
    plan: '10 days',
    priceLabel: 'Open to quotes',
    requestQuote: true,
    note: 'Nova Labs shortlisted your profile for a launch campaign.',
    businessNature: 'Consumer technology',
    about: 'Nova Labs builds small consumer devices and the software that makes them feel simple.',
    location: 'Bengaluru, Karnataka',
    dailyCommitment: '~3 hrs/day',
    weeklyTotal: '15 hrs/week',
    monthlyTotal: 'One-time',
    workingDays: ['Mon', 'Wed', 'Fri'],
    hours: 'One-time · about 24 hours total',
    deliverables: '3 launch reels — script, edit, captions and thumbnail variants for the new product.',
    deliverableItems: [
      { label: '3 launch reels', description: 'script, edit and captions' },
      { label: 'Thumbnail variants', description: '2 per reel' },
    ],
    requirements: 'Premiere Pro or CapCut, motion graphics, fast turnaround.',
    languages: ['English'],
    match: {
      countries: [{ label: 'India', matched: true }],
      regions: [{ label: 'Karnataka', matched: true }],
      languages: [{ label: 'English', matched: true }],
    },
    additional: [
      {
        label: 'Software',
        items: [
          { label: 'Premiere Pro', matched: true },
          { label: 'After Effects', matched: false },
        ],
      },
    ],
    assignment: { start: '10 Dec 2026', deadline: '20 Dec 2026', duration: '10 days' },
    expiresInDays: 5,
    bidsLeft: 3,
    time: '2 days ago',
    status: 'pending',
  },
]

const OFFER_PACKAGE = [
  { key: 'training', label: 'Training', amount: 35000 },
  { key: 'probation', label: 'Probation', amount: 45000 },
  { key: 'after', label: 'After probation', amount: 55000 },
]

export const OFFER_PACKAGE_TEMPLATE = OFFER_PACKAGE

export const INITIAL_OFFERS = [
  {
    id: 'of-1',
    role: 'Product Designer',
    business: 'Nova Labs',
    businessNote: 'Hybrid · Bengaluru · Full-time',
    status: 'sent',
    statusLabel: 'New offer',
    finalCounter: false,
    received: 'Today, 10:24 AM',
    effective: '1 Jan 2027',
    joinBy: '15 Jan 2027',
    validTill: '8 Dec 2026',
    letter: {
      kind: 'template',
      sections: [
        {
          key: 'role',
          title: 'Your role',
          body: 'You will join Nova Labs as a Product Designer, working with the design team on the product surface — flows, components and the design system.',
        },
        {
          key: 'compensation',
          title: 'Compensation',
          body: 'Training: ₹35,000 per month. Probation: ₹45,000 per month. After probation: ₹55,000 per month. Paid monthly, before deductions.',
        },
        {
          key: 'notice',
          title: 'Notice period',
          body: '60 days during probation, 30 days after confirmation. Hybrid working, three days a week from the Bengaluru studio.',
        },
      ],
      signatory: { name: 'Meera Kapoor', title: 'Head of Design, Nova Labs' },
    },
    package: OFFER_PACKAGE.map((row) => ({ ...row })),
    events: [
      {
        id: 'ev-1',
        at: 'Today, 10:24 AM',
        who: 'Business',
        action: 'sent an offer',
        note: 'We loved your portfolio — here is our offer. Happy to talk it through.',
      },
      {
        id: 'ev-2',
        at: 'Today, 10:31 AM',
        who: 'You',
        action: 'viewed the offer',
        note: '',
      },
    ],
  },
  {
    id: 'of-2',
    role: 'Video Editor',
    business: 'Bloom Media',
    businessNote: 'Remote · Part-time',
    status: 'negotiating',
    statusLabel: 'Negotiating',
    finalCounter: false,
    received: 'Yesterday, 4:10 PM',
    effective: '15 Jan 2027',
    joinBy: '31 Jan 2027',
    validTill: '12 Dec 2026',
    letter: {
      kind: 'simple',
      sections: [],
      description: 'A part-time editing role for our reels channel. Two days a week, remote, with a 30-day notice period after probation.',
      signatory: null,
    },
    package: OFFER_PACKAGE.map((row) => ({ ...row, amount: row.amount - 5000 })),
    events: [
      {
        id: 'ev-3',
        at: 'Yesterday, 4:10 PM',
        who: 'Business',
        action: 'sent an offer',
        note: 'A part-time editing role for our reels channel.',
      },
      {
        id: 'ev-4',
        at: 'Yesterday, 6:02 PM',
        who: 'You',
        action: 'requested a negotiation',
        note: 'Asked for ₹27,000/month after probation.',
      },
      {
        id: 'ev-5',
        at: 'Today, 9:12 AM',
        who: 'Business',
        action: 'accepted your negotiation',
        note: 'We can meet you at ₹27,000/month after probation.',
      },
    ],
  },
  {
    id: 'of-3',
    role: 'Graphic Designer',
    business: 'Squad Creative',
    businessNote: 'Remote · Full-time',
    status: 'accepted',
    statusLabel: 'Accepted',
    finalCounter: false,
    received: 'Monday, 11:40 AM',
    effective: '1 Feb 2027',
    joinBy: '15 Feb 2027',
    validTill: '20 Dec 2026',
    letter: {
      kind: 'simple',
      sections: [],
      description: 'Full-time remote design role with Squad Creative. Standard 60-day notice period and a 90-day probation.',
      signatory: null,
    },
    package: OFFER_PACKAGE.map((row) => ({ ...row, amount: row.amount - 3000 })),
    events: [
      {
        id: 'ev-6',
        at: 'Monday, 11:40 AM',
        who: 'Business',
        action: 'sent an offer',
        note: 'Excited to have you on the design team.',
      },
      {
        id: 'ev-7',
        at: 'Monday, 2:15 PM',
        who: 'You',
        action: 'accepted the offer',
        note: 'Joining details to follow from the business.',
      },
    ],
  },
]

export const APPLICATION_STEPS = [
  { id: 'mobile', title: 'Mobile verification', description: 'Enter your mobile number and email, then request your WhatsApp code.' },
  { id: 'personal', title: 'Personal Details', description: 'Who you are.' },
  { id: 'location', title: 'Location', description: 'Where you’re based.' },
  { id: 'practice', title: 'Practice', description: 'The work you do, the work you want.' },
  { id: 'portfolio', title: 'Portfolio', description: 'Show us your work.' },
  { id: 'account', title: 'Account setup', description: 'Create your login and agree to the terms.' },
]

export const APPLICATION_INITIAL = {
  phone: '98765 43210',
  email: 'ananya.rao@example.com',
  name: 'Ananya Rao',
  age: '27',
  gender: 'Female',
  country: 'India',
  state: 'Karnataka',
  district: 'Bengaluru Urban',
  summary:
    'Brand designer and video editor with four years of experience across D2C brands — packaging, social campaigns and short-form video.',
  experienceYears: '4',
  portfolioLink: 'https://behance.net/ananyarao',
  password: 'demo-password',
  confirm: 'demo-password',
  terms: true,
}

export const DASHBOARD_ACTIVITY = [
  { id: 'ac-1', text: 'Nova Labs sent you a job offer for Product Designer.', time: 'Today, 10:24 AM', tone: 'new' },
  { id: 'ac-2', text: 'Bloom Media accepted your negotiation.', time: 'Today, 9:12 AM', tone: 'ok' },
  { id: 'ac-3', text: 'Squad Creative Studio invited you to a 2-hour/day subscription.', time: '2 hours ago', tone: 'info' },
  { id: 'ac-4', text: 'Your Video Editor job profile was submitted for review.', time: 'Yesterday', tone: 'muted' },
]
