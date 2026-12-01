import localFont from 'next/font/local'

// Same typeface as /squadbooks/ so the deck reads as part of that visual
// family: Geist for everything, no second family.
const site = localFont({
  src: './fonts/geist-latin.woff2',
  weight: '100 900',
  style: 'normal',
  variable: '--ppe-font',
  display: 'swap',
})

const title = 'Partner Program: How It Works'
const description =
  'The UpSquad Partner Program explained: hourly and output-based subscriptions with assigned clients, plus one-time assignments. How partners get work, what they commit to, and when they get paid.'
const url = 'https://www.upsquadconnect.com/partner-program/explainer/'

export const metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url },
  twitter: { card: 'summary_large_image', title, description },
}

export default function PartnerExplainerLayout({ children }) {
  return <div className={site.variable}>{children}</div>
}
