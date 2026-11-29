// formatPrice.js — Audrey (issue #2) · formatPrice(1250) → '1 250 €'
export function formatPrice(price) {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(price)
}
