import { redirect } from 'next/navigation'
import { PEOPLE } from './people'

// Igor's card moved to a numbered URL. Redirect the old /card so any QR/link
// already in the wild keeps working.
export default function LegacyCardRedirect() {
  redirect(PEOPLE.igor.cardPath)
}
