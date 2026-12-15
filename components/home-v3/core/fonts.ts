import { Bricolage_Grotesque, JetBrains_Mono } from 'next/font/google'

/** Display: a variable grotesque with weight, width and optical-size axes —
 *  the kinetic type pushes wght/wdth around in response to the cursor. */
export const display = Bricolage_Grotesque({
  subsets: ['latin'],
  axes: ['wdth', 'opsz'],
  variable: '--hx-display',
  display: 'swap',
})

export const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--hx-mono',
  display: 'swap',
})
