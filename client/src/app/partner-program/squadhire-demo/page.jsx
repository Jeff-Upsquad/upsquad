import SquadHireDemo from '../../../components/squadhire-demo/SquadHireDemo'

const title = 'SquadHire demo — sign-up, profiles and job offers'
const description =
  'An interactive, dummy-data walkthrough of the SquadHire talent experience: choose Jobs, the Partner Program or both, build your basic profile and job profiles, receive opportunities, and accept, decline or negotiate job offers.'
const url = 'https://www.upsquadconnect.com/partner-program/squadhire-demo/'

export const metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url },
  twitter: { card: 'summary_large_image', title, description },
}

export default function SquadHireDemoPage() {
  return <SquadHireDemo />
}
