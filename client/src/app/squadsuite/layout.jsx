import localFont from 'next/font/local'
import { Inter } from 'next/font/google'

// Typography matches the SquadBooks page: Geist for site copy (self-hosted,
// variable 100–900) and Inter for the in-product UI mockups.
const site = localFont({
  src: './fonts/geist-latin.woff2',
  weight: '100 900',
  style: 'normal',
  variable: '--sq-site-font',
  display: 'swap',
})
const ui = Inter({ subsets: ['latin'], variable: '--sq-ui-font', display: 'swap' })

export default function SquadSuiteLayout({ children }) {
  return <div className={`${site.variable} ${ui.variable}`}>{children}</div>
}
