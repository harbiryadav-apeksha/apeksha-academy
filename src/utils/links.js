// Helpers for building safe phone / WhatsApp links from teacher-entered numbers.

const digitsOnly = (value) => String(value || '').replace(/\D/g, '');

// wa.me needs the full international number without "+" or spaces.
// Indian numbers are often typed as 10 digits (or with a leading 0), so add the 91 prefix.
function toWhatsAppNumber(value) {
  let digits = digitsOnly(value);
  if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  if (digits.length === 10) digits = '91' + digits;
  return digits;
}

export function buildWhatsAppLink(number, message) {
  const base = `https://wa.me/${toWhatsAppNumber(number)}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

// tel: links work best without spaces or dashes.
export function buildTelLink(phone) {
  const raw = String(phone || '').trim();
  const cleaned = raw.replace(/[^\d+]/g, '');
  return `tel:${cleaned}`;
}

// Display helper: "919876543210" -> "+91 98765 43210"
export function formatWhatsAppDisplay(value) {
  const digits = toWhatsAppNumber(value);
  if (digits.length === 12 && digits.startsWith('91')) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  return digits ? `+${digits}` : '';
}

// Indian mobile numbers: 10 digits starting 6-9, optionally prefixed with +91 / 91 / 0.
export function isValidIndianMobile(value) {
  let digits = digitsOnly(value);
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits);
}
