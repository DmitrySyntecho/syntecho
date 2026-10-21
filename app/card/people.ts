/* ── Conference card registry ──────────────────────────────────────────────
   One entry per person. Each gets a numbered URL (/card-<id>) so links aren't
   guessable and we can add more team members later without touching the UI.
   PHONE must be E.164 and match the TEL line in that person's /public/*.vcf. */

export type Person = {
  /** Stable key used internally. */
  slug: string
  /** Numbered public route, e.g. '/card-2847'. */
  cardPath: string
  /** Full display name. */
  name: string
  /** First name — used in the pre-filled "Text Me" greeting. */
  firstName: string
  /** Line under SYNTECHO. */
  descriptor: string
  /** One-line mission/tagline. */
  tagline: string
  /** Optimized square photo in /public, or omit to show initials. */
  photo?: string
  /** Fallback shown in the photo circle when no photo is set. */
  initials: string
  /** Downloadable vCard path in /public. */
  vcf: string
  /** Suggested filename for the vCard download. */
  vcfDownloadName: string
  /** E.164 phone, or omit to hide Call + Text Me. */
  phone?: string
  email: string
  website: string
  instagram?: string
  linkedin?: string
}

export const PEOPLE: Record<string, Person> = {
  igor: {
    slug: 'igor',
    cardPath: '/card-2847',
    name: 'Igor Ulasenka',
    firstName: 'Igor',
    descriptor: 'Custom Software · Automation · AI Agents',
    tagline: 'Close the gaps. Control the pulse. Own your freedom.',
    photo: '/techgap/igor.webp',
    initials: 'IU',
    vcf: '/igor.vcf',
    vcfDownloadName: 'Igor-Ulasenka.vcf',
    phone: '+18182993960',
    email: 'igor@syntecho.com',
    website: 'https://syntecho.com',
    instagram: 'https://instagram.com/igorvlas.life',
    linkedin: 'https://linkedin.com/in/igor-ulasenka-221a5393',
  },
  halina: {
    slug: 'halina',
    cardPath: '/card-5193',
    name: 'Halina Drankovich',
    firstName: 'Halina',
    descriptor: 'Custom Software · Automation · AI Agents',
    tagline: 'Close the gaps. Control the pulse. Own your freedom.',
    photo: '/techgap/halina.webp',
    initials: 'HD',
    vcf: '/halina.vcf',
    vcfDownloadName: 'Halina-Drankovich.vcf',
    phone: '+13478784663',
    email: 'halina@syntecho.com',
    website: 'https://syntecho.com',
    instagram: 'https://instagram.com/galina_drankovich',
    linkedin: 'https://linkedin.com/in/halina-drankovich-620a7186',
  },
  anastasiya: {
    slug: 'anastasiya',
    cardPath: '/card-7416',
    name: 'Anastasiya Beliankova',
    firstName: 'Anastasiya',
    descriptor: 'Custom Software · Automation · AI Agents',
    tagline: 'Close the gaps. Control the pulse. Own your freedom.',
    photo: '/techgap/anastasiya.webp',
    initials: 'AB',
    vcf: '/anastasiya.vcf',
    vcfDownloadName: 'Anastasiya-Beliankova.vcf',
    phone: '+17324561225',
    email: 'anastasiya@syntecho.com',
    website: 'https://syntecho.com',
  },
}
