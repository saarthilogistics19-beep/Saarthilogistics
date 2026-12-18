// Google Tag Manager helpers. GTM itself is loaded in index.html (GTM-KF9CBCH4).
// Events pushed here can be used as "Custom Event" triggers inside GTM.

export function track(event, params = {}) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}

// One click listener for the whole page: tracks WhatsApp, phone and email link clicks.
//   whatsapp_click | phone_click | email_click  (with link_text and link_section)
export function trackContactClicks() {
  const onClick = (e) => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    const href = a.getAttribute('href');
    const event = href.startsWith('https://wa.me/')
      ? 'whatsapp_click'
      : href.startsWith('tel:')
        ? 'phone_click'
        : href.startsWith('mailto:')
          ? 'email_click'
          : null;
    if (!event) return;
    const section = a.closest('section[id], footer, header');
    track(event, {
      link_text: a.textContent.trim(),
      link_section: section ? section.id || section.tagName.toLowerCase() : a.className || 'page'
    });
  };
  document.addEventListener('click', onClick);
  return () => document.removeEventListener('click', onClick);
}
