// formatDate.js — Audrey (issue #2) · formatDate('2026-12-20') → '20/12/2026'
export function formatDate(isoDate) {
  if (!isoDate) return ''
  const [year, month, day] = isoDate.split('-')
  return `${day}/${month}/${year}`
}
