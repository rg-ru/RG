import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';

const configFile = new URL('../config.js', import.meta.url);
const escapeHtml = value => value.replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));

// Render the same configured address into static legal documents, without JS.
export function renderContactEmail(html, configuredEmail) {
  const email = configuredEmail?.trim() || '';
  const valid = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) && !/[?&#\r\n]/.test(email);
  const markup = valid
    ? `<a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>`
    : '<span>Kontaktadresse wird ergänzt</span>';
  return html.replace(/<span data-contact-email>[\s\S]*?<\/span>/g, markup);
}

export async function renderSiteHtml(html) {
  if (!/data-contact-(email|whatsapp|options)/.test(html)) return html;
  const scope = { window: {} };
  runInNewContext(await readFile(configFile, 'utf8'), scope, { timeout: 100 });
  const config = scope.window.RG_LABS_CONFIG || {};
  html = renderContactEmail(html, config.contactEmail);
  const phone = (config.whatsappNumber || '').replace(/[\s()+-]/g, '');
  const validPhone = /^[1-9]\d{6,14}$/.test(phone);
  const phoneLabel = phone.startsWith('49') ? phone.replace(/^49(\d{3})(\d+)$/, '+49 $1 $2') : `+${phone}`;
  const whatsapp = validPhone ? `<a href="https://wa.me/${phone}" rel="noreferrer">${escapeHtml(phoneLabel)}</a>` : '<span>WhatsApp-Nummer wird ergänzt</span>';
  html = html.replace(/<span data-contact-whatsapp>[\s\S]*?<\/span>/g, whatsapp);
  const email = config.contactEmail?.trim() || '';
  const emailMarkup = renderContactEmail('<span data-contact-email></span>', email);
  const options = [];
  if (emailMarkup.startsWith('<a ')) options.push(`<a class="contact-option contact-option-email" href="mailto:${escapeHtml(email)}"><span class="contact-option-icon" aria-hidden="true">@</span><span><strong>Per E-Mail</strong><span>${escapeHtml(email)}</span></span></a>`);
  if (validPhone) options.push(`<a class="contact-option" href="https://wa.me/${phone}" rel="noreferrer"><span class="contact-option-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M20 11.5a8 8 0 0 1-8 8 9 9 0 0 1-3.5-.7L4 20l1.2-4.4a8 8 0 1 1 14.8-4.1Z"/><path d="M8 9h8M8 13h5"/></svg></span><span><strong>Per WhatsApp</strong><span>${escapeHtml(phoneLabel)}</span></span></a>`);
  return html.replace(/<span data-contact-options>[\s\S]*?<\/span>/g, options.length ? `<div class="contact-options">${options.join('')}</div>` : '<span class="contact-placeholder">Kontaktmöglichkeiten werden ergänzt</span>');
}
