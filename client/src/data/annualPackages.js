import { subscriptionAddons } from './accountant'

// Annual compliance packages (/customers/annual-compliance-packages/).
// Every price and filing rule on that page comes from this file.
//
// RATES are the line prices from UpSquad's own Pvt Ltd annual quote. The other
// entity packages are built from the same line prices, minus what that entity
// does not have to file.
//
// Filing rules last checked: December 2026, for FY 2026-27.
export const PACKAGE_YEAR = 'FY 2026–27'
export const RULES_CHECKED = 'December 2026'

export const RATES = {
  gstPerMonth: 700,
  accounts: 3000,
  incomeTax: 3000,
  roc: 5000,
  kycPerPerson: 2000,
  audit: 10000,
}

// Existing add-on prices live in data/accountant.js; reuse them as numbers.
const addonPrice = (title) => {
  const addon = subscriptionAddons.find((x) => x.title === title)
  return addon ? Number(addon.price.replace(/[^\d]/g, '')) : null
}

// Every item is priced as `price` x `qty` `unit`s. A null price means we quote
// it case by case.
const gstLine = {
  id: 'gst',
  title: 'GST returns',
  detail: 'GSTR-1 and GSTR-3B. Leave out if you’re not GST registered',
  price: RATES.gstPerMonth,
  qty: 12,
  unit: ['month', 'months'],
}
const booksLine = {
  id: 'books',
  title: 'Accounts Subscription',
  includes: 'Accountant + accounting software',
  detail: 'Up to 10 transactions a month',
  price: RATES.accounts,
  unit: ['year', 'years'],
}
const itrLine = (form) => ({
  id: 'itr',
  title: 'Income tax return',
  detail: form,
  price: RATES.incomeTax,
  unit: ['year', 'years'],
})
const kycLine = (unit) => ({
  id: 'kyc',
  title: 'DIR-3 KYC',
  detail: 'Due once every three years. Leave out if it isn’t due this year',
  price: RATES.kycPerPerson,
  qty: 2,
  unit,
})

const gstWork = {
  needs: 'gst',
  title: 'GST returns',
  items: [
    'GSTR-1 and GSTR-3B filed every month',
    'Nil returns filed in months with no sales',
    'Purchase bills matched with GSTR-2B, so you claim the right input credit',
  ],
}
const booksWork = {
  needs: 'books',
  title: 'Accounts Subscription',
  items: [
    'An UpSquad accountant who keeps your books, up to 10 transactions a month',
    'SquadBooks accounting software, or we work in the software you already use',
    'Bank entries reconciled',
    'Profit & loss account and balance sheet for the year',
  ],
}
const taxWork = (form, extra = []) => ({
  needs: 'itr',
  title: 'Income tax',
  items: [
    'Tax computation for the year',
    `${form} prepared and filed`,
    'Advance tax estimate and reminders before each instalment',
    ...extra,
  ],
})

const tds = {
  id: 'tds',
  title: 'TDS returns',
  detail: 'You deduct tax on salaries, rent, contractors or professional fees',
  price: addonPrice('TDS filing'),
  qty: 4,
  unit: ['quarter', 'quarters'],
}
const payroll = {
  id: 'payroll',
  title: 'ESI & PF filing',
  detail: 'Your team is large enough for ESI (10+) or EPF (20+) registration',
  price: addonPrice('ESI & PF filing'),
  qty: 12,
  unit: ['month', 'months'],
}
const taxAudit = {
  id: 'tax-audit',
  title: 'Tax audit',
  detail: 'Turnover above ₹1 crore, or ₹10 crore if at most 5% of it is in cash',
  price: null,
}
const gstAnnual = {
  id: 'gst-annual',
  title: 'GST annual return (GSTR-9, 9C)',
  detail: 'Turnover above ₹2 crore. GSTR-9C applies above ₹5 crore',
  price: null,
}
const lut = {
  id: 'lut',
  title: 'LUT for exports',
  detail: 'You export goods or services without paying IGST. Renewed every year',
  price: null,
}
const licences = {
  id: 'licences',
  title: 'Licence renewals and professional tax',
  detail: 'Trade licence, Shops & Establishments, FSSAI and state professional tax',
  price: null,
}
const fla = {
  id: 'fla',
  title: 'FLA return to RBI',
  detail: 'You have foreign investment. Due by 15 July',
  price: null,
}

const monthlyGst = { date: '11th & 20th', every: 'Every month', title: 'GSTR-1, then GSTR-3B', needs: 'gst' }
const advanceTax = {
  needs: 'itr',
  date: '15 Jun, Sep, Dec, Mar',
  every: 'Four times a year',
  title: 'Advance tax instalments',
  note: 'If your tax for the year is ₹10,000 or more. A single 15 March instalment under presumptive tax.',
}
const itrSmall = {
  needs: 'itr',
  date: '31 Aug 2027',
  title: 'Income tax return',
  note: '31 October 2027 if your accounts need an audit.',
}
const kycDate = { date: '30 Jun 2027', title: 'DIR-3 KYC', note: 'Only for those whose three-year KYC falls due.', needs: 'kyc' }

export const ENTITIES = [
  {
    id: 'proprietorship',
    name: 'Sole proprietorship',
    short: 'Proprietorship',
    noun: 'business',
    summary: 'No Registrar filings and no yearly statutory audit. An Accounts Subscription, GST returns and your own tax return cover it.',
    lines: [gstLine, booksLine, itrLine('ITR-3 or ITR-4')],
    work: [
      gstWork,
      booksWork,
      taxWork('ITR-3 or ITR-4', ['Presumptive and regular tax compared, so you file the one that suits you']),
    ],
    calendar: [monthlyGst, advanceTax, itrSmall],
    addons: [tds, payroll, taxAudit, gstAnnual, lut, licences],
  },
  {
    id: 'partnership',
    name: 'Partnership firm',
    short: 'Partnership',
    noun: 'firm',
    summary: 'The firm files its own tax return, separate from the partners. No yearly Registrar filing.',
    lines: [gstLine, booksLine, itrLine('ITR-5, for the firm')],
    work: [
      gstWork,
      {
        ...booksWork,
        items: [...booksWork.items, 'Partner capital accounts and profit share'],
      },
      taxWork('ITR-5', ['Partner salary and interest checked against the deductible limits']),
    ],
    calendar: [monthlyGst, advanceTax, itrSmall],
    addons: [
      {
        ...tds,
        title: 'TDS returns, including partner payments',
        detail: 'A partner’s salary, interest, bonus and commission cross ₹20,000 in the year, or you deduct other TDS',
      },
      { id: 'partner-itr', title: 'Partners’ personal tax returns', detail: 'Partners want their own ITR handled with the firm’s', price: null, qty: 2, unit: ['return', 'returns'] },
      { id: 'deed', title: 'Partnership deed changes', detail: 'A partner joins or leaves, or profit shares change', price: null },
      payroll,
      taxAudit,
      gstAnnual,
      lut,
      licences,
    ],
  },
  {
    id: 'llp',
    name: 'LLP',
    short: 'LLP',
    noun: 'LLP',
    summary: 'Two Registrar filings every year, even with no business. Audit only above the LLP limits.',
    lines: [
      gstLine,
      booksLine,
      { id: 'roc', title: 'ROC filings', detail: 'Form 11 and Form 8', price: RATES.roc, unit: ['year', 'years'] },
      kycLine(['partner', 'partners']),
      itrLine('ITR-5'),
    ],
    work: [
      gstWork,
      {
        ...booksWork,
        items: [...booksWork.items, 'Partner capital accounts and profit share'],
      },
      {
        needs: 'roc',
        title: 'ROC filings',
        items: [
          'Form 11, the annual return',
          'Form 8, the statement of account and solvency',
          'DIR-3 KYC for designated partners, when due',
        ],
      },
      taxWork('ITR-5'),
    ],
    calendar: [
      monthlyGst,
      advanceTax,
      { date: '30 May 2027', needs: 'roc', title: 'Form 11', note: 'Annual return of the LLP.' },
      kycDate,
      itrSmall,
      { date: '30 Oct 2027', needs: 'roc', title: 'Form 8', note: 'Statement of account and solvency.' },
    ],
    addons: [
      { id: 'audit', title: 'LLP audit', detail: 'Needed above ₹40 lakh turnover or ₹25 lakh contribution', price: RATES.audit, unit: ['year', 'years'] },
      {
        ...tds,
        title: 'TDS returns, including partner payments',
        detail: 'A partner’s salary, interest, bonus and commission cross ₹20,000 in the year, or you deduct other TDS',
      },
      { id: 'llp-changes', title: 'LLP agreement and partner changes', detail: 'Form 3 or Form 4, within 30 days of the change', price: null },
      { id: 'partner-itr', title: 'Partners’ personal tax returns', detail: 'Partners want their own ITR handled with the LLP’s', price: null, qty: 2, unit: ['return', 'returns'] },
      payroll,
      taxAudit,
      gstAnnual,
      lut,
      fla,
      licences,
    ],
  },
  {
    id: 'private-limited',
    name: 'Private limited company',
    short: 'Pvt Ltd',
    noun: 'company',
    summary: 'The fullest list: a statutory audit and Registrar filings every year, even with no sales.',
    lines: [
      gstLine,
      booksLine,
      { id: 'audit', title: 'Statutory audit', detail: 'Required every year for a company', price: RATES.audit, unit: ['year', 'years'] },
      { id: 'roc', title: 'ROC filings', detail: 'AOC-4 and MGT-7/7A', price: RATES.roc, unit: ['year', 'years'] },
      kycLine(['director', 'directors']),
      itrLine('ITR-6'),
    ],
    work: [
      gstWork,
      booksWork,
      {
        needs: 'roc',
        title: 'Audit and ROC filings',
        items: [
          'Statutory audit by an independent Chartered Accountant',
          'AOC-4, the audited financial statements',
          'MGT-7 or MGT-7A, the annual return',
          'DIR-3 KYC for directors, when due',
        ],
      },
      {
        needs: 'roc',
        title: 'Yearly company paperwork',
        items: [
          'AGM notice and minutes, drafted for your signature',
          'Directors’ report',
          'Yearly director disclosures, MBP-1 and DIR-8',
        ],
      },
      taxWork('ITR-6'),
    ],
    calendar: [
      monthlyGst,
      advanceTax,
      kycDate,
      { date: '30 Sep 2027', needs: 'roc', title: 'Annual general meeting', note: 'Audit finished and accounts approved by now.' },
      { date: '30 Oct 2027', needs: 'roc', title: 'AOC-4', note: 'Within 30 days of the AGM. Earlier AGM, earlier deadline.' },
      { date: '31 Oct 2027', needs: 'itr', title: 'Income tax return', note: 'ITR-6.' },
      { date: '29 Nov 2027', needs: 'roc', title: 'MGT-7 or MGT-7A', note: 'Within 60 days of the AGM.' },
    ],
    addons: [
      tds,
      { id: 'dpt3', title: 'DPT-3', detail: 'The company has outstanding loans or advances. Due by 30 June', price: null },
      { id: 'msme1', title: 'MSME-1', detail: 'You owe a micro or small supplier for more than 45 days. Filed twice a year', price: null, qty: 2, unit: ['return', 'returns'] },
      { id: 'adt1', title: 'Auditor appointment (ADT-1)', detail: 'An auditor is appointed or reappointed. Due within 15 days', price: null },
      { id: 'cs', title: 'Company Secretary support', detail: 'Board meetings, registers, share allotments and transfers', price: addonPrice('CS services'), qty: 12, unit: ['month', 'months'] },
      { id: 'director-itr', title: 'Directors’ personal tax returns', detail: 'Directors want their own ITR handled with the company’s', price: null, qty: 2, unit: ['return', 'returns'] },
      payroll,
      taxAudit,
      gstAnnual,
      lut,
      fla,
      licences,
    ],
  },
]

export const DEFAULT_ENTITY = 'private-limited'
export const getEntity = (id) => ENTITIES.find((e) => e.id === id)

// How items are grouped on the builder, the quote, the PDF and WhatsApp.
export const CATEGORIES = [
  { id: 'accounts', title: 'Accounting', items: ['books'] },
  { id: 'tax', title: 'GST and income tax', items: ['gst', 'itr', 'gst-annual', 'lut', 'tds', 'tax-audit', 'partner-itr', 'director-itr'] },
  { id: 'roc', title: 'Audit and ROC filings', items: ['audit', 'roc', 'kyc', 'dpt3', 'msme1', 'adt1', 'cs', 'llp-changes'] },
  { id: 'other', title: 'Other services', items: [] },
]
const categoryOf = (id) => (CATEGORIES.find((c) => c.items.includes(id)) || CATEGORIES.at(-1)).id

// Items split into the groups above, in order, without the empty ones.
export const groupItems = (items) =>
  CATEGORIES.map((c) => ({
    ...c,
    items: items
      .filter((i) => categoryOf(i.id) === c.id)
      .sort((a, b) => (c.items.indexOf(a.id) >>> 0) - (c.items.indexOf(b.id) >>> 0)),
  })).filter((c) => c.items.length > 0)

// Builder rows for an entity: package items ticked, extras unticked.
export const buildItems = (entity) =>
  [
    ...entity.lines.map((l) => ({ ...l, group: 'package', on: true })),
    ...entity.addons.map((l) => ({ ...l, group: 'extra', on: false })),
  ].map((l) => ({ qty: 1, unit: ['filing', 'filings'], ...l }))

export const itemAmount = (item) => Math.round((Number(item.price) || 0) * (Number(item.qty) || 0))
export const hasPrice = (item) => item.price !== null && item.price !== ''
export const itemsTotal = (items) => items.reduce((sum, i) => (i.on ? sum + itemAmount(i) : sum), 0)
export const startingTotal = (entity) => itemsTotal(buildItems(entity))
export const GST_RATE = 0.18

// Side-by-side table. Values are in ENTITIES order.
export const COMPARISON = [
  { label: 'GST returns', values: ['If registered', 'If registered', 'If registered', 'If registered'] },
  { label: 'Income tax return', values: ['ITR-3 or ITR-4', 'ITR-5', 'ITR-5', 'ITR-6'] },
  { label: 'Yearly ROC filings', values: [null, null, 'Form 11, Form 8', 'AOC-4, MGT-7/7A'] },
  { label: 'Yearly audit', values: ['Only if tax audit applies', 'Only if tax audit applies', 'Above ₹40 lakh turnover or ₹25 lakh contribution', 'Always'] },
  { label: 'DIR-3 KYC', values: [null, null, 'Every three years', 'Every three years'] },
  { label: 'TDS on partner payments', values: [null, 'Above ₹20,000 a year', 'Above ₹20,000 a year', null] },
  { label: 'Yearly general meeting', values: [null, null, null, 'By 30 September'] },
]

export const FAQS = [
  {
    q: 'What if I have more than 10 transactions a month?',
    a: 'Tell us your usual volume and we’ll quote the Accounts Subscription for it. If you also need payroll and monthly reports, look at our monthly accountant plans.',
    link: { href: '/customers/accountant-subscription-explainer/', label: 'See the monthly plans' },
  },
  {
    q: 'My company had no sales this year. Do I still need this?',
    a: 'For a private limited company or an LLP, yes. The Registrar filings and the income tax return are due even with no business, and a company also needs its audit. Late Registrar forms cost ₹100 per form for each day of delay for a company.',
  },
  {
    q: 'Who does the statutory audit?',
    a: 'An independent practising Chartered Accountant. The law doesn’t allow a company’s auditor to also keep its books, so the audit is always done separately from your Accounts Subscription.',
  },
  {
    q: 'Why can I leave DIR-3 KYC out?',
    a: 'It used to be filed every year. Since 31 March 2026 it is due once every three financial years, by 30 June. If your directors or partners aren’t due this year, you don’t pay for it. A change of phone, email or address still has to be reported within 30 days.',
  },
  {
    q: 'What if I join part-way through the year?',
    a: 'We confirm your start month, and exactly which returns and filings are covered, before you pay.',
  },
  {
    q: 'What isn’t in the price?',
    a: 'GST on our fee, government filing fees, digital signatures, and any late fees or penalties from earlier periods. We tell you these amounts before anything is filed.',
  },
]
