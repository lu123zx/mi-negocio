import { CONTACT } from '../data/content';

/**
 * Builds a `wa.me` deep link pre-filled with the given message, URL-encoded
 * and ready to open in a new tab.
 */
export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Opens WhatsApp (in a new tab) with a pre-filled message built from a set
 * of labeled fields. Used to forward lead-capture forms as a real, working
 * delivery channel since the site has no backend of its own.
 *
 * Returns `false` when the browser's pop-up blocker prevented the tab from
 * opening, so the caller can fall back to a visible link instead of leaving
 * the user thinking the lead was sent when it wasn't.
 */
export function sendLeadToWhatsApp(intro: string, fields: Record<string, string>): boolean {
  const lines = Object.entries(fields)
    .filter(([, value]) => value && value.trim().length > 0)
    .map(([label, value]) => `${label}: ${value}`);

  const message = [intro, '', ...lines].join('\n');
  const opened = window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  return opened != null;
}
