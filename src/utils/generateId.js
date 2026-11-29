// generateId.js — Audrey (issue #2) · creates a unique id, e.g. generateId('booking') → 'booking-1764421234567'
export function generateId(prefix){
  return `${prefix}-${Date.now()}`
}
