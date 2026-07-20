// Single source of truth for contact info (CTM swaps the displayed number).
// Set NEXT_PUBLIC_PHONE in Netlify env vars (format: "(888) 807-8315").
const raw = process.env.NEXT_PUBLIC_PHONE ?? '(888) 807-8315'
const digits = raw.replace(/\D/g, '')

export const PHONE_DISPLAY = raw
export const PHONE_TEL = `tel:${digits}`
export const PHONE_TEL_INTL = `tel:+1${digits}`
