import TeamQuoteBuilder from '../../../../components/annual-packages/TeamQuoteBuilder'
import '../../../../components/annual-packages/annual-packages.css'

// Outside the (main) layout: a working tool with no site header or footer.
export const metadata = {
  title: 'Quote builder',
  robots: { index: false, follow: false },
}

export default function QuotePage() {
  return (
    <main>
      <TeamQuoteBuilder />
    </main>
  )
}
