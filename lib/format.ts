/** Format a string as a US phone number mask: (123) 456-7890. Caps at 10 digits. */
export function formatUsPhone(input: string): string {
  const d = input.replace(/\D/g, '').slice(0, 10)
  if (d.length === 0) return ''
  if (d.length < 4) return `(${d}`
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`
}
