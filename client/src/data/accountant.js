export const accountantBenefits = [
  {
    icon: 'squadhub',
    title: 'Squad Hub',
    featured: 'core',
    label: 'Your workspace',
    pills: ['View work', 'Track progress', 'Chat'],
    desc: 'Manage all your work through Squad Hub. View submissions, track progress, chat, and interact with your accountants in one place.',
  },
  {
    icon: 'squad-manager',
    title: 'Squad Manager',
    featured: 'core',
    label: 'Your support',
    pills: ['Oversee', 'Assist', 'Support'],
    desc: 'A Squad Manager assists you with overall management and support, and makes sure everything is getting done. They oversee and help — they are not a full project manager.',
  },
  {
    icon: 'pause',
    title: 'Pause Anytime',
    featured: 'flex',
    label: 'No lock-in',
    desc: 'Pause your subscription anytime. Your balance stays safe for 6 months.',
  },
  {
    icon: 'cancel',
    title: 'Cancel Anytime',
    featured: 'flex',
    label: 'No lock-in',
    desc: 'No long-term commitments. Full flexibility, always.',
  },
  { icon: 'replacement', title: 'Replacement', desc: 'If you are not happy with the accountant assigned to you, you can replace them any number of times.' },
  { icon: 'talent-swapping', title: 'Talent Swapping', desc: 'Swap to another accountant anytime to perfectly match your books, compliance, or reporting needs.' },
  { icon: 'unlimited-changes', title: 'Unlimited Changes', desc: 'If you are not happy with the output, you can request an unlimited number of corrections.' },
  { icon: 'unlimited-requests', title: 'Unlimited Work Requests', desc: 'Submit as many tasks as you want. One request at a time, delivered with quality and consistency.' },
  { icon: 'scale-up', title: 'Scale Up When Needed', desc: 'Upgrade or purchase multiple plans to expand your accounting capacity instantly.' },
  { icon: 'zero-downtime', title: 'Zero Downtime', desc: 'Even if your accountant is on leave, you will get a backup.', note: 'Available at Rs 1,000 per month additional cost.' },
]

// What every accountant subscription covers by default (explainer script §2).
export const subscriptionIncluded = [
  { title: 'Day-to-day accounting', desc: 'Your books are kept current — entries, ledgers, and reconciliations handled as work happens.' },
  { title: 'Monthly accounting reports', desc: 'A clear summary of where your business stands, delivered every month.' },
  { title: 'Staff attendance management', desc: 'Your team\u2019s attendance tracked through the included Attendance & Payroll software.' },
  { title: 'Payroll calculation', desc: 'Salaries calculated accurately every month, ready to pay.' },
]

// Starting-price terms shown in the "What's included" section: the first two
// months are a trial period at the plan's starting price, then pricing
// follows real effort and only changes with notice and the client's consent.
export const subscriptionPriceSteps = [
  {
    label: 'First 2 months \u00b7 trial period',
    desc: 'You pay your plan\u2019s starting price \u2014 fixed for both months.',
  },
  {
    label: 'After the trial',
    desc: 'Your price is based on the effort your accounting takes \u2014 it can go up or down from your trial plan.',
  },
  {
    label: 'As your business grows',
    desc: 'Your subscription price can change with the workload \u2014 never without advance notice, and only after you confirm it.',
  },
]

// Optional add-ons a business can attach to its subscription (script §2).
// `price` is the starting (base) price; `unit` is the billing period.
export const subscriptionAddons = [
  { title: 'GST filing', desc: 'GST returns prepared and filed before every deadline.', price: '₹1,000', unit: '/month' },
  { title: 'ESI & PF filing', desc: 'Statutory ESI and EPF filings for eligible teams.', price: '₹1,000', unit: '/month' },
  { title: 'TDS filing', desc: 'Quarterly TDS returns prepared and filed on time.', price: '₹1,499', unit: '/quarter' },
  { title: 'Income tax filing', desc: 'ITR preparation and filing for the business.', price: '₹4,999', unit: '/year' },
  { title: 'Annual filing', desc: 'Year-end statutory filings and submissions.', price: '₹7,999', unit: '/year' },
  { title: 'CA services', desc: 'Chartered Accountant review, audit support, and sign-offs.', price: '₹2,999', unit: '/month' },
  { title: 'CS services', desc: 'Company Secretary support — ROC compliance, board minutes, and registers.', price: '₹2,499', unit: '/month' },
  { title: 'Documentation support', desc: 'Agreements, registrations, and business paperwork prepared and organised.', price: '₹999', unit: '/month' },
  { title: 'CFO services', desc: 'Virtual CFO for budgeting, cash-flow planning, and financial strategy.', price: '₹10,000', unit: '/month' },
]

// Accounting platforms our accountants can work with (script §8). The only
// requirement: the software must support secure remote access.
export const softwarePlatforms = [
  'TallyPrime',
  'Zoho Books',
  'QuickBooks',
  'Vyapar',
  'BUSY',
  'Marg ERP',
  'Odoo',
  'ERPNext',
  'Your own customized software',
]

export const bookkeepingServices = [
  { icon: 'presentations', title: 'Monthly bookkeeping', desc: 'Day-to-day books kept current — invoices, expenses, and ledgers reconciled every month.' },
  { icon: 'print', title: 'Bank reconciliation', desc: 'Statements matched to the books so you always know what is actually in the account.' },
  { icon: 'marketing', title: 'Accounts payable & receivable', desc: 'Bills and collections tracked, so nothing slips and cash flow stays visible.' },
  { icon: 'branding', title: 'Ledger clean-up', desc: 'Catch-up or clean-up of messy books from previous months or a previous accountant.' },
  { icon: 'icons', title: 'Financial statements', desc: 'P&L, balance sheet, and year-end statements you can actually use.' },
  { icon: 'uiux', title: 'MIS reports', desc: 'Clear monthly reports that make decisions easy — not a dump of raw numbers.' },
]

export const complianceServices = [
  { icon: 'short-form', title: 'GST returns', desc: 'GSTR-1 and GSTR-3B filed before every deadline.' },
  { icon: 'long-form', title: 'TDS returns', desc: 'Quarterly TDS filings handled on time, with the paperwork in order.' },
  { icon: 'corporate', title: 'Income tax filing', desc: 'ITR preparation and filing for the business — no last-minute scramble.' },
  { icon: 'product', title: 'Payroll processing', desc: 'Salary processing, payslips, and statutory payroll filings.' },
  { icon: 'social-branding', title: 'ROC / MCA filings', desc: 'Company filings and statutory submissions when your business needs them.' },
  { icon: 'animated', title: 'Year-end close', desc: 'Close the year cleanly — books, statements, and filings lined up together.' },
]
