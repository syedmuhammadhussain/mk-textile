// MK Textile Service — static site generator.
// Run:  node build.mjs
// Writes the plain .html pages next to this file. Header, footer, navigation,
// rates and the contact widget live here once, so edit them here and rebuild
// rather than editing the generated pages by hand.

import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = dirname(fileURLToPath(import.meta.url));
// Cache-busting: each asset link carries a hash of the file, so browsers fetch it again only when it changes.
const ver = (p) => createHash('sha1').update(readFileSync(join(OUT, p))).digest('hex').slice(0, 8);
const CSS_V = ver('assets/css/style.css');
const JS_V = ver('assets/js/main.js');

const SITE_URL = 'https://mktextileservice.com'; // no trailing slash
// Icons are served from the public GitHub repo via jsDelivr: the host's bot check
// answers crawlers (Google favicon bot, link-preview bots) with an HTML page, not the image.
// Google Analytics 4 (client's property). Enquiries are sent as the generate_lead event (main.js).
const GA_ID = 'G-JVRNEDMNWT';
const ICON_CDN ='https://cdn.jsdelivr.net/gh/syedmuhammadhussain/mk-textile@main';
const SITE = 'MK Textile Service';
const EMAIL = 'info@mktextileservice.com';
const PHONE = '+923202308768'; // WhatsApp
const PHONE_DISPLAY = '+92 320 2308768';
// Enquiry form delivery: send.php on our own hosting emails each submission (with any
// attached files) to EMAIL and sends the customer an acknowledgement. FormSubmit stays
// as a backup only, used when send.php cannot be reached (main.js).
const FORM_ACTION = `https://formsubmit.co/${EMAIL}`;
const WA_URL = `https://wa.me/${PHONE.replace(/\D/g, '')}`;
const LINKEDIN_URL = 'https://www.linkedin.com/company/mk-textile-service/';
// Client Portal sign-in. Staging for now; switch to the production portal address when it goes live.
const PORTAL_URL = 'https://mk-portal-staging.mk-portal.workers.dev/login';

/* ---------- icons (24px line icons) ---------- */
const ICONS = {
  arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  close: '<path d="M18 6 6 18M6 6l12 12"/>',
  upload: '<path d="M20 16.5A3.5 3.5 0 0 0 17.5 10h-.8A6 6 0 1 0 5 15.6"/><path d="M12 12v8"/><path d="m8.5 15.5 3.5-3.5 3.5 3.5"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
  shirt: '<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/>',
  layers: '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',
  bed: '<path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>',
  box: '<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
  truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
  unload: '<rect x="3" y="3" width="18" height="12" rx="2"/><path d="M9 3v12M15 3v12"/><path d="M12 17v5"/><path d="m9 19.5 3 2.5 3-2.5"/>',
  factory: '<path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M17 18h1"/><path d="M12 18h1"/><path d="M7 18h1"/>',
  report: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  scale: '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  pin: '<path d="M20 10c0 4.99-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 14.99 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  book: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  clipboard: '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
  tag: '<path d="M12.59 2.59A2 2 0 0 0 11.17 2H4a2 2 0 0 0-2 2v7.17a2 2 0 0 0 .59 1.41l8.7 8.7a2.43 2.43 0 0 0 3.42 0l6.58-6.58a2.43 2.43 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',
  bulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  activity: '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',
  scissors: '<circle cx="6" cy="6" r="3"/><path d="M8.12 8.12 12 12"/><path d="M20 4 8.12 15.88"/><circle cx="6" cy="18" r="3"/><path d="M14.8 14.8 20 20"/>',
  listChecks: '<path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/>',
  bell: '<path d="M10.27 21a2 2 0 0 0 3.46 0"/><path d="M3.26 15.33A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.67C19.41 13.96 18 12.5 18 8A6 6 0 0 0 6 8c0 4.5-1.41 5.96-2.74 7.33"/>',
  route: '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  user: '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
};
const icon = (name, cls = '') =>
  `<svg class="icon${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;
const arrow = icon('arrow', 'icon--arrow');
const waIcon = '<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.29A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.33.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.33 11.89-11.89 0-3.18-1.24-6.16-3.48-8.41"/></svg>';

// Company logo mark (MK + swoosh). Light variant is for dark backgrounds.
const emblemFull = `<img class="brand-logo" src="assets/img/logo-header.png" width="339" height="176" alt="">`;
const emblemWide = `<img class="brand-wide" src="assets/img/logo-landscape.png" width="1130" height="180" alt="">`;
const emblemWideFoot = `<img class="brand-wide brand-mark--on-dark" src="assets/img/logo-landscape-light.png" width="1130" height="180" alt="" loading="lazy"><img class="brand-wide brand-mark--on-light" src="assets/img/logo-landscape.png" width="1130" height="180" alt="" loading="lazy">`;

/* ---------- shared data ---------- */
// The seven inspection services and the separate Factory Assessment, with the
// agreed standard rates (USD). Names here are used everywhere: pages, menus,
// footer, enquiry form and structured data.
const SERVICES = [
  { key: 'sample-picking', file: 'sample-picking.html', icon: 'box', name: 'Sample Picking', short: 'Random selection of samples from production or available stock.', rate: 100, fixed: true },
  { key: 'production-monitoring', file: 'production-monitoring.html', icon: 'activity', name: 'Production Monitoring', short: 'Agreed visits following progress, quality and corrective actions.', rate: 200 },
  { key: 'final-inspection', file: 'final-inspection.html', icon: 'clipboard', name: 'Final Inspection', short: 'Completed goods checked against the agreed AQL before shipment.', rate: 200 },
  { key: 'during-production', file: 'during-production-inspection.html', icon: 'scissors', name: 'During Production Inspection', short: 'Work in progress checked to catch recurring defects early.', rate: 200 },
  { key: 'inline-inspection', file: 'inline-inspection.html', icon: 'layers', name: 'In-line Inspection', short: 'Checks on the production line, stage by stage, with defects corrected at source.', rate: 200 },
  { key: 'defect-sorting', file: '100-percent-inspection-defect-sorting.html', icon: 'listChecks', name: '100% Inspection &amp; Defect Sorting', short: 'Every piece inspected, defects segregated, sorted and counted.', rate: 200 },
  { key: 'container', file: 'container-loading-unloading-inspection.html', icon: 'truck', name: 'Container Loading &amp; Unloading Inspection', short: 'Container, cartons, quantities and handling at loading and unloading.', rate: 200 },
];
const FACTORY = { key: 'factory-assessment', file: 'factory-assessment.html', icon: 'factory', name: 'Factory Assessment', short: 'Independent review of capability, quality controls and readiness.', rate: 300 };
const ALL = [...SERVICES, FACTORY];
const svcBy = (key) => ALL.find((s) => s.key === key);

const KARACHI_NOTE = 'Standard rates apply to services conducted within Karachi. For cities apart from Karachi, charges may vary.';
const RATE_NOTE = `${KARACHI_NOTE} Final quotations depend on the agreed service scope, location, duration and manpower requirements.`;

// Product coverage: shown inside the relevant services, not offered as separate services.
const GARMENT_PRODUCTS = ['Apparel and garments', 'Denim', 'Woven garments', 'Knitwear', 'Sportswear', 'Socks and hosiery', 'Children&rsquo;s wear'];
const HOME_PRODUCTS = ['Towels', 'Bathrobes', 'Bedding', 'Pillowcases', 'Duvet covers', 'Quilts', 'Kitchen textiles'];
const PRODUCTS = [...GARMENT_PRODUCTS, ...HOME_PRODUCTS];

const MONITORING = [
  'Production progress against the agreed plan.',
  'Workmanship, stitching, construction and measurements.',
  'Quality performance and recurring defects.',
  'Corrective actions taken by the factory.',
  'Delivery progress against the agreed schedule.',
  'Findings, photographs and a report after each visit.',
];

// Enquiry form: ?service=<key> preselects the service.
const enquiry = (service) => `contact.html${service ? `?service=${service}` : ''}#enquiry`;
const strip = (s) => s.replace(/&amp;/g, '&').replace(/&rsquo;/g, '’').replace(/&middot;/g, '·');

/* ---------- layout ---------- */
// Language menu. Pages are written in English; other languages are machine
// translated in the browser (Google Translate), switched from the header.
const LANGS = [['en', 'English', 'EN'], ['es', 'Spanish', 'ES'], ['it', 'Italian', 'IT'], ['fr', 'French', 'FR'], ['de', 'German', 'DE'], ['ar', 'Arabic', 'AR'], ['zh-CN', 'Simplified Chinese', 'CN']];
const langSwitch = `<details class="lang notranslate" translate="no">
        <summary aria-label="Choose language">${icon('globe')}<span data-lang-current>EN</span>${icon('chevron')}</summary>
        <ul class="lang-menu">${LANGS.map(([code, name, short]) => `<li><button type="button" data-lang="${code}" data-short="${short}" lang="${code}"><span class="lang-code">${short}</span><span class="lang-name">${name}</span>${icon('check', 'lang-tick')}</button></li>`).join('')}</ul>
      </details>`;
const NAV = [
  ['index.html', 'Home'],
  ['about.html', 'About Us'],
  ['inspection-services.html', 'Inspection Services'],
  ['factory-assessment.html', 'Factory Assessment'],
  ['how-it-works.html', 'How It Works'],
  ['knowledge-centre.html', 'Knowledge Centre'],
  ['contact.html', 'Get in Touch'],
  ['client-login.html', 'Client Login'],
];

function header(active, section) {
  const subLink = (s) => `<li><a href="${s.file}"${s.file === active ? ' aria-current="page"' : ''}>${icon(s.icon)}<span><strong>${s.name}</strong><small>${s.short}</small></span></a></li>`;
  const items = NAV.filter(([href]) => href !== 'contact.html' && href !== 'client-login.html').map(([href, label]) => {
    const current = href === active ? ' aria-current="page"' : '';
    const inSection = href === section ? ' class="is-active"' : '';
    if (href !== 'inspection-services.html') return `<li${inSection}><a href="${href}"${current}>${label}</a></li>`;
    return `<li class="has-sub${href === section ? ' is-active' : ''}">
          <a href="${href}"${current}>${label}</a>
          <button class="sub-toggle" type="button" aria-expanded="false" aria-label="Show inspection services">${icon('chevron')}</button>
          <ul class="sub">
            ${SERVICES.map(subLink).join('\n            ')}
            <li><a class="sub-all" href="inspection-services.html">All services and standard rates ${arrow}</a></li>
          </ul>
        </li>`;
  }).join('\n        ');

  return `<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="index.html" aria-label="${SITE} — home">
      ${emblemFull}${emblemWide}
    </a>
    <button class="nav-toggle" type="button" aria-controls="site-nav" aria-expanded="false" aria-label="Open menu">${icon('menu', 'icon--open')}${icon('close', 'icon--close')}</button>
    <nav class="site-nav" id="site-nav" aria-label="Main">
      <ul class="nav-list">
        ${items}
      </ul>
      <a class="btn btn--outline nav-login" href="client-login.html"${active === 'client-login.html' ? ' aria-current="page"' : ''}>${icon('user')}Client Login</a>
      ${langSwitch}
    </nav>
  </div>
</header>`;
}

const footer = `<footer class="site-footer">
  <div class="container footer-grid">
    <div>
      <a class="brand" href="index.html" aria-label="${SITE} — home">
        ${emblemWideFoot}
      </a>
      <p class="footer-about">Independent third-party textile inspection and factory assessment services in Pakistan.</p>
    </div>
    <nav aria-label="Quick links">
      <h2>Quick Links</h2>
      <ul>
        ${NAV.map(([href, label]) => `<li><a href="${href}">${label}</a></li>`).join('\n        ')}
      </ul>
    </nav>
    <nav aria-label="Services">
      <h2>Our Services</h2>
      <ul>
        ${ALL.map((s) => `<li><a href="${s.file}">${s.name}</a></li>`).join('\n        ')}
      </ul>
    </nav>
    <div class="footer-contact">
      <h2>Contact</h2>
      <ul>
        <li><a href="mailto:${EMAIL}">${icon('mail')}<span translate="no">${EMAIL}</span></a></li>
        <li><a href="${WA_URL}" data-whatsapp>${icon('chat')}<span translate="no">WhatsApp ${PHONE_DISPLAY}</span></a></li>
        <li><a href="${LINKEDIN_URL}" target="_blank" rel="noopener">${icon('linkedin')}<span>Follow us on LinkedIn</span></a></li>
        <li><span class="footer-line">${icon('pin')}Based in Karachi, Pakistan</span></li>
      </ul>
    </div>
  </div>
  <div class="container footer-bottom">
    <span>&copy; <span data-year>2026</span> ${SITE}. All rights reserved.</span>
    <span class="footer-legal"><a href="privacy-policy.html">Privacy Policy</a><a href="terms.html">Terms &amp; Conditions</a></span>
  </div>
</footer>`;

const widget = `<a class="wa-float" href="${WA_URL}" data-whatsapp aria-label="Chat with us on WhatsApp">${waIcon}<span>WhatsApp</span></a>`;

const built = [];

/* ---------- Title Case for headings, bullet points, chips, buttons and link labels ----------
   Content is written in sentence case; every heading-like label is rendered in
   Title Case here so no page can miss it. Short connecting words stay lower case
   (except as the first word), and words with capitals already (GSM, AQL,
   WhatsApp) are kept as written. Paragraphs and FAQ questions are not touched. */
const SMALL_WORDS = new Set(['a', 'an', 'and', 'as', 'at', 'but', 'by', 'for', 'from', 'in', 'into', 'nor', 'of', 'on', 'or', 'per', 'the', 'to', 'vs', 'via', 'with']);
const titleText = (str, state) => str.replace(/([A-Za-zÀ-ÿ’']+(?:&rsquo;[a-z]+)?|&[a-z]+;)/g, (w, _m, offset, all) => {
  if (w.startsWith('&')) return w;
  const before = state.tail + all.slice(0, offset); // text of earlier tags counts too ("<strong>Lot:</strong> the …")
  const first = state.first;
  state.first = false;
  const afterHyphen = /-$/.test(before);
  const afterColon = /[:.?!]\s*$/.test(before);
  const last = /^[\s.?!,:;]*$/.test(all.slice(offset + w.length)); // last word is always capitalised
  if (!first && !last && !afterColon && !afterHyphen && SMALL_WORDS.has(w)) return w;
  if (afterHyphen && SMALL_WORDS.has(w)) return w;
  return /^[a-z]/.test(w) ? w[0].toUpperCase() + w.slice(1) : w;
});
const titleInner = (inner) => {
  const state = { first: true, tail: '' };
  return inner.replace(/(<svg[\s\S]*?<\/svg>)|(<[^>]+>)|([^<]+)/g, (m, svg, tag, txt) => {
    if (!txt) return m;
    const out = titleText(txt, state);
    state.tail = (state.tail + txt).slice(-20);
    return out;
  });
};
const titleCaseHtml = (html) => html
  .replace(/<(h[1-3])(\s[^>]*)?>([\s\S]*?)<\/\1>/g, (m, tag, attrs = '', inner) => `<${tag}${attrs}>${titleInner(inner)}</${tag}>`)
  .replace(/<ul class="(chips|checks[^"]*|hero-points)">([\s\S]*?)<\/ul>/g, (m, cls, inner) => `<ul class="${cls}">${inner.replace(/<li>([\s\S]*?)<\/li>/g, (x, t) => `<li>${titleInner(t)}</li>`)}</ul>`)
  .replace(/<(a|span|button)(\s[^>]*class="[^"]*\b(?:btn|link-arrow)\b[^"]*"[^>]*)>([\s\S]*?)<\/\1>/g, (m, tag, attrs, inner) => `<${tag}${attrs}>${titleInner(inner)}</${tag}>`);

/* Preloader + page veil. CSS is inline so it paints before the stylesheet
   arrives. main.js runs the 0-100 count (first visit ~1.2 s, later pages in the
   same session ~0.4 s), then lifts the curtain. The inline head script is a 4 s
   safety net if main.js never runs. */
const PRELOAD_CSS = `<style>
html{background:#FAF6EF}
body.lock{overflow:hidden}
#preload{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;background:radial-gradient(120% 100% at 50% 0%,#FFFDF8 0%,#FAF6EF 52%,#F3E7D3 100%);transition:transform 1s cubic-bezier(.76,0,.24,1) .2s,border-radius 1s cubic-bezier(.76,0,.24,1) .2s,visibility 0s 1.3s;will-change:transform}
#preload.done{transform:translateY(-104%);border-radius:0 0 50% 50%/0 0 14vh 14vh;visibility:hidden}
.pl-box{display:grid;justify-items:center;gap:24px;padding:20px;font-family:Inter,"Segoe UI",system-ui,sans-serif;transition:opacity .35s ease,transform .5s cubic-bezier(.76,0,.24,1)}
#preload.done .pl-box{opacity:0;transform:translateY(-40px) scale(.96)}
.pl-mark{position:relative;width:150px;height:150px;display:grid;place-items:center}
.pl-mark .disc{position:absolute;inset:14px;border-radius:50%;background:#fff;box-shadow:0 18px 50px rgba(80,10,19,.14)}
.pl-mark img{position:relative;width:92px;height:auto;animation:plPulse 2.2s cubic-bezier(.22,.8,.28,1) infinite}
.pl-ring{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg)}
.pl-ring circle{fill:none;stroke-width:3}
.pl-track{stroke:rgba(80,10,19,.08)}
.pl-prog{stroke:url(#plGrad);stroke-linecap:round;stroke-dasharray:100;stroke-dashoffset:100}
.pl-orbit{position:absolute;inset:-8px;border-radius:50%;border:1px dashed rgba(197,155,39,.45);animation:plSpin 9s linear infinite}
.pl-orbit::after{content:"";position:absolute;top:-4px;left:50%;width:8px;height:8px;margin-left:-4px;border-radius:50%;background:#C59B27;box-shadow:0 0 12px #C59B27}
.pl-name{font-size:1rem;font-weight:800;letter-spacing:.34em;color:#500A13;text-align:center;line-height:1.4;animation:plTrack 1.1s cubic-bezier(.22,.8,.28,1) both}
.pl-sub{margin-top:6px;font-size:.62rem;font-weight:700;letter-spacing:.28em;color:#9A7212;text-transform:uppercase;text-align:center;line-height:1.3;animation:plFade .9s .25s ease both}
.pl-count{font-size:.78rem;font-weight:700;letter-spacing:.18em;color:#500A13;font-variant-numeric:tabular-nums;animation:plFade .6s .35s ease both}
#preload.pl-quick .pl-text,#preload.pl-quick .pl-count{display:none}
#veil{position:fixed;inset:0;z-index:9998;pointer-events:none;background:#FAF6EF;transform:translateY(104%);border-radius:50% 50% 0 0/14vh 14vh 0 0;transition:transform .6s cubic-bezier(.76,0,.24,1),border-radius .6s cubic-bezier(.76,0,.24,1)}
html.leaving #veil{transform:none;border-radius:0}
@keyframes plSpin{to{transform:rotate(360deg)}}
@keyframes plPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
@keyframes plTrack{from{opacity:0;letter-spacing:.9em;filter:blur(6px)}to{opacity:1;letter-spacing:.34em;filter:none}}
@keyframes plFade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){#preload *{animation:none!important}#preload,.pl-box{transition:opacity .3s,visibility 0s .3s}#preload.done{transform:none;opacity:0}}
</style>
<noscript><style>#preload{display:none!important}body.lock{overflow:auto!important}</style></noscript>`;
const PRELOADER = `<div id="preload" role="status" aria-label="Loading MK Textile Service">
  <div class="pl-box">
    <div class="pl-mark">
      <span class="pl-orbit"></span>
      <svg class="pl-ring" viewBox="0 0 150 150" aria-hidden="true"><defs><linearGradient id="plGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C59B27"/><stop offset="1" stop-color="#500A13"/></linearGradient></defs><circle class="pl-track" cx="75" cy="75" r="70"/><circle class="pl-prog" cx="75" cy="75" r="70" pathLength="100"/></svg>
      <span class="disc"></span><img src="assets/img/logo-mark.png" width="439" height="192" alt="">
    </div>
    <div class="pl-text"><div class="pl-name" translate="no">MK TEXTILE SERVICE</div><div class="pl-sub">Inspection &amp; Factory Assessment</div></div>
    <div class="pl-count" aria-hidden="true"><span data-pl-num>0</span>%</div>
  </div>
</div>
<div id="veil" aria-hidden="true"></div>`;
const TOTOP = `<button class="totop" type="button" aria-label="Back to top"><svg class="tt-ring" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21"/><circle class="tt-prog" cx="24" cy="24" r="21" pathLength="100"/></svg><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg></button>`;

/* Watermark photos behind each hero (Unsplash, see assets/img/hero/SOURCES.txt).
   Several photos crossfade; one sits still. Legal and thank-you pages have none. */
const GARMENT_PHOTO = ['garment-rack'], HOME_PHOTO = ['bed-linen'];
const HERO_PHOTOS = {
  'index.html': ['folded-fabric', 'garment-rack', 'bed-linen', 'container-ship'],
  'inspection-services.html': ['garment-rack', 'folded-fabric', 'bed-linen', 'container-ship'],
  'sample-picking.html': ['folded-fabric'],
  'production-monitoring.html': ['factory'],
  'final-inspection.html': GARMENT_PHOTO,
  'during-production-inspection.html': ['thread-spools'],
  'inline-inspection.html': ['garment-rack'],
  '100-percent-inspection-defect-sorting.html': ['measuring-tape'],
  'container-loading-unloading-inspection.html': ['container-ship'],
  'factory-assessment.html': ['factory'],
  'how-it-works.html': ['measuring-tape'],
  'client-login.html': ['folded-fabric'],
  'about.html': ['thread-spools'],
  'knowledge-centre.html': ['measuring-tape'],
  'contact.html': ['thread-spools'],
  'guide-aql-garment-inspection.html': ['measuring-tape'],
  'guide-common-garment-defects.html': GARMENT_PHOTO,
  'guide-inspection-services-explained.html': GARMENT_PHOTO,
  'guide-production-monitoring.html': ['factory'],
  'guide-defect-sorting.html': ['folded-fabric'],
  'guide-socks-hosiery-inspection.html': ['thread-spools'],
  'guide-home-textile-inspection.html': HOME_PHOTO,
  'guide-container-loading-unloading.html': ['container-ship'],
  'guide-factory-assessment.html': ['factory'],
};
const heroPhoto = (names) => `<div class="hero-photo${names.length > 1 ? ' is-mix' : ''}" aria-hidden="true">${names.map((n, i) => `<img src="assets/img/hero/${n}-900.webp" srcset="assets/img/hero/${n}-900.webp 900w, assets/img/hero/${n}-1600.webp 1600w" sizes="(max-width: 760px) 100vw, 62vw" width="1600" height="1066" alt="" decoding="async"${i ? ' loading="lazy"' : ''}${i === 0 ? ' class="on"' : ''}>`).join('')}</div>`;
const withHeroPhoto = (file, body) => {
  const names = HERO_PHOTOS[file];
  if (!names) return body;
  return body.replace(/<section class="(hero|page-hero)">/, (m) => `${m}\n    ${heroPhoto(names)}`);
};

function page({ file, title, description, body, jsonld, section, noindex }) {
  body = withHeroPhoto(file, body);
  const canonical = SITE_URL ? `\n<link rel="canonical" href="${SITE_URL}/${file === 'index.html' ? '' : file.replace(/\.html$/, '')}">` : '';
  const ld = jsonld ? `\n<script type="application/ld+json">${JSON.stringify(jsonld)}</script>` : '';
  const html = `<!doctype html>
<html lang="en" data-shade="2">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">${file === '404.html' ? '\n<base href="/">' : ''}
<script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}');</script>
<title>${title}</title>
<meta name="description" content="${description}">${noindex ? '\n<meta name="robots" content="noindex">' : canonical}
<meta name="theme-color" content="#500A13">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${SITE}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${SITE_URL}/${file === 'index.html' ? '' : file.replace(/\.html$/, '')}">
<meta property="og:image" content="${ICON_CDN}/assets/img/og-image.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${SITE} logo">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="${ICON_CDN}/assets/img/og-image.jpg">
<link rel="icon" href="${ICON_CDN}/favicon.ico" sizes="48x48">
<link rel="icon" href="${ICON_CDN}/assets/img/favicon-96.png" sizes="96x96" type="image/png">
<link rel="icon" href="${ICON_CDN}/assets/img/favicon-192.png" sizes="192x192" type="image/png">
<link rel="apple-touch-icon" href="assets/img/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&amp;display=swap" media="print" onload="this.media='all'">
<noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&amp;display=swap"></noscript>
${PRELOAD_CSS}
<link rel="stylesheet" href="assets/css/style.css?v=${CSS_V}">
<script>document.documentElement.classList.add('js');setTimeout(function(){var p=document.getElementById('preload');if(p){p.classList.add('done');document.body.classList.remove('lock');document.documentElement.classList.add('is-loaded')}},4000)</script>
<script src="assets/js/main.js?v=${JS_V}" defer></script>${ld}
</head>
<body class="lock">
<div id="progress" aria-hidden="true"></div>
${PRELOADER}
${header(file, section || file)}
<main id="main">
${body}
</main>
${footer}
${widget}
${TOTOP}
</body>
</html>
`;
  writeFileSync(join(OUT, file), titleCaseHtml(html));
  if (!noindex) built.push(file);
}

/* ---------- reusable blocks ---------- */
const crumbs = (trail) => `<nav aria-label="Breadcrumb"><ol class="crumbs">
        <li><a href="index.html">Home</a></li>
        ${trail.map(([label, href]) => (href ? `<li><a href="${href}">${label}</a></li>` : `<li aria-current="page">${label}</li>`)).join('\n        ')}
      </ol></nav>`;

const pageHero = ({ trail, eyebrow, h1, lead, iconName, buttons = '' }) => `<section class="page-hero">
    <div class="container">
      ${crumbs(trail)}
      <div class="page-hero-inner">
        ${iconName ? `<span class="icon-tile">${icon(iconName)}</span>` : ''}
        <div>
          <p class="eyebrow">${eyebrow}</p>
          <h1>${h1}</h1>
          <p class="lead">${lead}</p>
          ${buttons ? `<div class="btn-row">${buttons}</div>` : ''}
        </div>
      </div>
    </div>
  </section>`;

const list = (items, cls) => `<ul class="${cls}">${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
const block = (h2, inner, lead = '') => `<section class="reveal">
          <h2>${h2}</h2>${lead ? `\n          <p>${lead}</p>` : ''}
          ${inner}
        </section>`;
const note = (h3, text, ic = 'clipboard') => `<div class="note">
            <span class="note-icon">${icon(ic)}</span>
            <div>
              <h3>${h3}</h3>
              <p>${text}</p>
            </div>
          </div>`;

const ctaBand = (h2, p, buttons) => `<section class="section section--tight">
    <div class="container">
      <div class="cta-band reveal">
        <div>
          <h2>${h2}</h2>
          <p>${p}</p>
        </div>
        <div class="btn-row">${buttons}</div>
      </div>
    </div>
  </section>`;

const price = (s) => `US$${s.rate} <small>${s.fixed ? '/ Fixed Fee' : '/ Man-Day'}</small>`;

const serviceLd = (name, description) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  serviceType: name,
  description,
  provider: { '@type': 'Organization', name: SITE, url: SITE_URL + '/' },
  areaServed: { '@type': 'Country', name: 'Pakistan' },
});

const otherServices = (currentKey) => `<div class="aside-links">
          <h2>Other services</h2>
          <ul>
            ${ALL.filter((s) => s.key !== currentKey).map((s) => `<li><a href="${s.file}">${s.name}${icon('arrow')}</a></li>`).join('\n            ')}
          </ul>
        </div>`;

// Knowledge Centre guides linked from a service page (ARTICLES is defined below; read at call time).
const serviceGuides = (key) => {
  const gs = ARTICLES.filter((a) => (a.services || [a.related.key]).includes(key));
  return gs.length ? `<div class="aside-links">
          <h2>Related guides</h2>
          <ul>
            ${gs.map((a) => `<li><a href="${a.file}">${a.title}${icon('arrow')}</a></li>`).join('\n            ')}
          </ul>
        </div>` : '';
};

function servicePage({ svc, title, description, intro, eyebrow, when, scope, products, checkpoints, procedure, deliverables, extra = [], parent = true }) {
  const steps = (items) => `<ol class="steps steps--3">
            ${items.map(([h, p]) => `<li><h3>${h}</h3><p>${p}</p></li>`).join('\n            ')}
          </ol>`;
  page({
    file: svc.file,
    section: parent ? 'inspection-services.html' : svc.file,
    title,
    description,
    jsonld: serviceLd(strip(svc.name), description),
    body: `${pageHero({
      trail: parent ? [['Inspection Services', 'inspection-services.html'], [svc.name]] : [[svc.name]],
      eyebrow,
      h1: svc.name,
      lead: intro,
      iconName: svc.icon,
    })}
  <section class="section">
    <div class="container detail">
      <div class="detail-main">
        ${block('When it is required', list(when, 'checks'))}
        ${block('Inspection scope', list(scope, 'checks checks--2'))}
        ${products ? block('Product coverage', list(products, 'chips')) : ''}
        ${block('Key checkpoints', list(checkpoints, 'checks checks--2'))}
        ${block('Procedure', steps(procedure))}
        ${block('Reporting and deliverables', list(deliverables, 'checks'))}
        ${extra.join('\n        ')}
      </div>
      <aside class="detail-aside">
        <div class="aside-card">
          <p class="rate-label">Standard rate</p>
          <p class="rate">${price(svc)}</p>
          <p>${KARACHI_NOTE} <a href="inspection-services.html#rates">All rates</a></p>
          <a class="btn btn--primary btn--block" href="${enquiry(svc.key)}">Request a Quotation ${arrow}</a>
        </div>
        ${serviceGuides(svc.key)}
        ${otherServices(svc.key)}
      </aside>
    </div>
  </section>`,
  });
}

/* ---------- Knowledge Centre articles ---------- */
const ARTICLES = [
  {
    file: 'guide-aql-garment-inspection.html', cat: 'Sampling &amp; AQL', related: svcBy('final-inspection'),
    services: ['final-inspection', 'sample-picking', 'during-production'],
    title: 'Understanding AQL in Garment Inspection',
    desc: 'How acceptance sampling works in garment inspection: lot, sample size, sampling plan, acceptance criteria and defect classification.',
    intro: 'Acceptance sampling lets a buyer judge a production lot by inspecting an agreed sample instead of every piece. AQL is the part of that agreement which sets how many defects are acceptable in the sample.',
    parts: [
      ['Key terms', ['<strong>Lot:</strong> the quantity of goods presented for inspection.', '<strong>Sample size:</strong> the number of pieces drawn from the lot for inspection.', '<strong>Sampling plan:</strong> the agreed rules that set the sample size and the number of defects permitted.', '<strong>Acceptance criteria:</strong> the limits agreed for each class of defect.']],
      ['Defect classification', ['<strong>Critical:</strong> a defect that may be unsafe or breach a mandatory requirement.', '<strong>Major:</strong> a defect likely to affect use, saleability or appearance.', '<strong>Minor:</strong> a small departure from the standard that is unlikely to affect use.']],
      ['What sampling does not do', ['Sampling is not a 100% inspection.', 'A passed sample does not guarantee that every item in the lot is free from defects.', 'The result applies to the lot and conditions inspected, against the agreed criteria.']],
    ],
    close: 'Agree the standard, the inspection level and the acceptance limits with your inspection provider before the inspection. ISO 2859-1 is commonly used for acceptance sampling; confirm the edition that applies to your order.',
  },
  {
    file: 'guide-common-garment-defects.html', cat: 'Garments', related: svcBy('final-inspection'),
    services: ['final-inspection', 'during-production', 'inline-inspection', 'defect-sorting'],
    title: 'Common Garment Defects and Quality Inspection',
    desc: 'A buyer&rsquo;s guide to the garment and apparel defects most often found in third-party inspection: stitching, fabric, measurements, print, labels and finishing, and how each is classified.',
    intro: 'Most defects found in a garment inspection fall into a few groups. Knowing them helps a buyer write clearer quality requirements, brief the factory before production and read an inspection report with confidence.',
    parts: [
      ['Stitching and seam defects', [
        '<strong>Broken or skipped stitches:</strong> gaps in the stitch line that weaken the seam and can open in use or washing.',
        '<strong>Open seams:</strong> a seam that has come apart or was never fully closed, usually classified as major.',
        '<strong>Puckering:</strong> wavy, gathered fabric along a seam, often caused by thread tension or feeding problems.',
        '<strong>Uneven stitching:</strong> irregular stitch length, or stitches per inch outside the specification.',
        '<strong>Raw edges and loose threads:</strong> unfinished edges and untrimmed threads that spoil the appearance.',
      ], 'Seams hold a garment together, so seam defects are among the most frequent findings in apparel inspection.'],
      ['Fabric and appearance defects', [
        '<strong>Holes, cuts and snags:</strong> damage to the fabric, usually classified as major because it affects use.',
        '<strong>Stains and soiling:</strong> oil, dirt or marker marks picked up during cutting, sewing or packing.',
        '<strong>Shade variation:</strong> colour differences between panels of one garment, between garments, or against the approved standard.',
        '<strong>Twisting and shape distortion:</strong> side seams or legs that twist, common in knitwear and denim.',
        '<strong>Fabric faults:</strong> slubs, yarn defects, barr&eacute; lines or uneven dyeing visible on the face of the garment.',
      ], 'Fabric faults can come from weaving, knitting or dyeing, or from handling in the factory.'],
      ['Measurements and fit', [
        '<strong>Out-of-tolerance measurements:</strong> body length, chest, waist, inseam or sleeve outside the agreed tolerance.',
        '<strong>Size mix-ups:</strong> the size label does not match the actual garment.',
        '<strong>Asymmetry:</strong> left and right sides, pockets or sleeves that do not match.',
      ], 'Measurements are checked against the buyer&rsquo;s size specification and the agreed tolerances.'],
      ['Print, embroidery, trims and labels', [
        '<strong>Print defects:</strong> misregistration, cracking, missing colour, smudging or wrong placement.',
        '<strong>Embroidery defects:</strong> loose threads, puckering around the design, wrong colours or wrong position.',
        '<strong>Trims and accessories:</strong> missing, damaged or wrong buttons, zips, snaps, drawcords or rivets.',
        '<strong>Labels:</strong> wrong, missing or unreadable care, size, fibre content or brand labels.',
      ]],
      ['Finishing and packing', [
        '<strong>Pressing faults:</strong> creases, shine marks or poor folding.',
        '<strong>Packing errors:</strong> wrong polybag, missing hangtags, incorrect assortment or carton markings.',
      ]],
      ['How defects are classified', [
        '<strong>Critical:</strong> a defect that may be unsafe or breach a mandatory requirement, such as a broken needle left in a garment.',
        '<strong>Major:</strong> a defect likely to affect use, saleability or appearance, such as an open seam or a hole.',
        '<strong>Minor:</strong> a small departure from the standard that is unlikely to affect use, such as a short loose thread.',
      ], 'The same defect can be major for one buyer and minor for another, so the classification is agreed before inspection. See <a href="guide-aql-garment-inspection.html">Understanding AQL in Garment Inspection</a> for how classified defects are counted against the acceptance limits.'],
    ],
    faqs: [
      ['When should garment defects be checked?', 'Defects are cheapest to fix while production is still running. <a href="inline-inspection.html">In-line Inspection</a> and <a href="during-production-inspection.html">During Production Inspection</a> find recurring defects early, and a <a href="final-inspection.html">Final Inspection</a> checks the finished, packed goods before shipment.'],
      ['Who decides whether a defect is acceptable?', 'The buyer. An independent inspector records each finding and classifies it against the buyer&rsquo;s specification and the agreed defect classification.'],
      ['What happens if too many defects are found?', 'The result is reported to the buyer, who decides the next step. Common options are rework by the factory, a <a href="100-percent-inspection-defect-sorting.html">100% Inspection and Defect Sorting</a>, or a re-inspection.'],
    ],
    close: 'Whether a defect is acceptable depends on the buyer&rsquo;s requirements. Each finding is evaluated against the agreed specification and defect classification.',
  },
  {
    file: 'guide-inspection-services-explained.html', cat: 'Garments', related: svcBy('final-inspection'),
    title: 'Inspection Services Explained',
    desc: 'The seven inspection services and when each is used: Sample Picking, Production Monitoring, During Production Inspection, In-line Inspection, Final Inspection, 100% Inspection and Defect Sorting, and Container Loading and Unloading.',
    intro: 'Inspection can be arranged at different points of an order. Each service answers a different question about the goods.',
    parts: [['The seven services', [
      '<strong>Sample Picking:</strong> samples are selected at random from production or available stock, identified, counted and recorded.',
      '<strong>Production Monitoring:</strong> agreed visits follow production progress, quality performance, recurring defects and corrective actions until delivery.',
      '<strong>During Production Inspection:</strong> a single inspection of work in progress to find recurring defects early.',
      '<strong>In-line Inspection:</strong> each stage of the production line is checked while it runs, so defects are traced to their source and corrected on the line.',
      '<strong>Final Inspection:</strong> completed and packed goods are inspected against the agreed specifications and AQL.',
      '<strong>100% Inspection &amp; Defect Sorting:</strong> every piece within the agreed scope is inspected, and defective pieces are separated and counted.',
      '<strong>Container Loading &amp; Unloading Inspection:</strong> the container, cartons, quantities and handling are recorded at loading and at unloading.',
    ]]],
    close: 'An order can use one service or several. The scope, sampling plan and acceptance criteria are agreed with the client for each inspection.',
  },
  {
    file: 'guide-production-monitoring.html', cat: 'Garments', related: svcBy('production-monitoring'),
    services: ['production-monitoring', 'during-production', 'inline-inspection'],
    title: 'Production Monitoring in Garment Manufacturing',
    desc: 'How third-party production monitoring follows a garment order through manufacturing: progress, workmanship, recurring defects, corrective actions and delivery.',
    intro: 'Production Monitoring follows an order through agreed visits during manufacturing, so quality problems and delays are seen while there is still time to correct them.',
    parts: [
      ['What is monitored', MONITORING, 'Each visit follows the same agreed checklist, so progress and quality can be compared from one visit to the next.'],
      ['How a monitoring programme works', [
        '<strong>Agree the scope:</strong> the styles, quantities, factory, visit frequency and checklist are confirmed with the buyer.',
        '<strong>First visit:</strong> materials, the production plan and the first pieces off the line are reviewed.',
        '<strong>Follow-up visits:</strong> progress, workmanship, measurements and recurring defects are checked at each visit.',
        '<strong>Corrective actions:</strong> problems are raised with the factory, and the next visit checks whether they were corrected.',
        '<strong>Reporting:</strong> findings and photographs are shared with the buyer after each visit.',
      ]],
      ['Why buyers use it', [
        'Quality problems are identified early, while there is still time to correct them.',
        'Delays are seen in time to plan the shipment, instead of being discovered at the end.',
        'Recurring defects are stopped before they run through bulk production.',
        'The buyer has an independent view of the order on the factory floor, without travelling to the factory.',
      ], 'For buyers sourcing garments and home textiles from Pakistan, the main value is visibility.'],
      ['When it is most useful', [
        'Large or long-running orders.',
        'A new factory, a new product or a new fabric.',
        'Orders with tight delivery dates.',
        'Factories where quality problems have been seen on earlier orders.',
      ]],
      ['What the buyer receives', [
        'A report after each visit, with findings and photographs.',
        'Production progress compared with the agreed plan.',
        'Open issues, and the corrective actions agreed with the factory.',
        'Early warning of risks to quality or to the delivery date.',
      ]],
      ['Production Monitoring, During Production and In-line Inspection', [
        '<strong>Production Monitoring:</strong> several agreed visits that follow the order until delivery.',
        '<strong>During Production Inspection:</strong> a single inspection of work in progress at one point in production.',
        '<strong>In-line Inspection:</strong> checks at each stage of the production line while it runs, so defects are traced to their source.',
      ], 'These three services are often confused. The difference is how often, and where, production is checked.'],
    ],
    faqs: [
      ['How often are monitoring visits made?', 'The frequency is agreed with the buyer. It depends on the order size, the production schedule and the level of risk.'],
      ['Does Production Monitoring replace a Final Inspection?', 'No. Monitoring follows the production process, while a <a href="final-inspection.html">Final Inspection</a> checks the finished, packed goods against the agreed AQL before shipment.'],
      ['How is Production Monitoring charged?', 'Production Monitoring is charged per man-day. See <a href="inspection-services.html#rates">all rates</a>.'],
    ],
    close: 'Production Monitoring complements, and does not replace, a Final Inspection of the finished goods.',
  },
  {
    file: 'guide-defect-sorting.html', cat: 'Garments', related: svcBy('defect-sorting'),
    services: ['defect-sorting', 'final-inspection'],
    title: '100% Inspection and Defect Sorting',
    desc: 'When a 100% inspection and defect sorting is used for garments and home textiles, how defective pieces are segregated and counted, and what the sorting record contains.',
    intro: 'A 100% inspection checks every piece within the agreed scope instead of a sample. It is often used to sort goods after defects have been found, and it gives a count of good and defective pieces for the whole quantity.',
    parts: [
      ['When it is used', [
        'A final inspection found defects above the agreed limit, and the goods must be sorted before shipment.',
        'A defect is known to affect part of the production, such as one shade lot or one print run.',
        'Goods have been held or returned and must be checked before release.',
        'The buyer requires every piece to be checked, for example on a high-value or sensitive order.',
      ]],
      ['How sorting works', [
        '<strong>Agree the defect list:</strong> the defects to sort for and the acceptance criteria are confirmed with the buyer before work starts.',
        '<strong>Prepare the area:</strong> a clean, well-lit inspection area, with separate places for good and defective pieces.',
        '<strong>Inspect every piece:</strong> each piece within the agreed scope is checked against the defect list.',
        '<strong>Segregate and mark:</strong> defective pieces are separated and marked so they cannot return to the good goods.',
        '<strong>Count and record:</strong> good and defective pieces are counted by defect type, and by style, colour and size where agreed.',
      ]],
      ['What the sorting record contains', [
        'Quantity inspected.',
        'Quantity accepted and quantity rejected.',
        'Defects found, by type.',
        'Photographs of typical defects.',
        'Notes on any rework by the factory, where observed.',
      ]],
      ['Preparing for a sorting job', [
        'Approved samples or photographs of each defect to be sorted.',
        'The full quantity available in one place, with access to the cartons.',
        'Space, tables and lighting suitable for inspection.',
        'Agreement on how rejected pieces are marked and stored.',
      ], 'Good preparation makes sorting faster and the result more reliable.'],
      ['Sorting versus sample inspection', [
        'A sample inspection estimates the quality of a lot from an agreed sample.',
        'A 100% inspection checks every piece within the agreed scope and gives actual counts.',
        'Sorting takes more time and manpower, so it is usually chosen when a problem is already known.',
      ]],
    ],
    faqs: [
      ['Who repairs the defective pieces?', 'Rework is the factory&rsquo;s responsibility. The inspection team separates, marks and counts defective pieces, and reworked pieces can be checked again if agreed.'],
      ['How long does a 100% inspection take?', 'The time needed depends on the quantity, the defect list and the manpower agreed for the job.'],
      ['Is a 100% inspection free from error?', 'Every piece is checked, but the result depends on the defect list, lighting, time and manpower agreed. Clear defect definitions give the most reliable sorting.'],
    ],
    close: 'A clear defect list, agreed before sorting starts, is the most important factor in a reliable result.',
  },
  {
    file: 'guide-home-textile-inspection.html', cat: 'Home Textiles', related: svcBy('final-inspection'),
    services: ['final-inspection', 'during-production', 'defect-sorting'],
    title: 'Home Textile Quality Inspection',
    desc: 'What a third-party inspector checks on home textiles such as towels, bathrobes, bedding, quilts and kitchen textiles: appearance, GSM, size, stitching, shade, labels and packing.',
    intro: 'Home textiles are judged on appearance, size, weight and how they are finished and packed. Each product type has its own checklist.',
    parts: [
      ['Products covered', HOME_PRODUCTS, 'Pakistan is a major supplier of home textiles. Each product has its own checklist, built from the buyer&rsquo;s specification.'],
      ['Appearance and workmanship', [
        '<strong>Fabric and pile:</strong> holes, pulled loops, uneven pile on towels, slubs and weaving faults.',
        '<strong>Stitching and hems:</strong> broken stitches, open or uneven hems, and loose threads.',
        '<strong>Stains and soiling:</strong> oil, dirt or marks from production and handling.',
        '<strong>Print and embroidery:</strong> placement, colour, registration and finish.',
      ]],
      ['Size, weight and shade', [
        '<strong>Dimensions:</strong> length and width measured against the specification and tolerance.',
        '<strong>GSM and weight:</strong> fabric weight checked against the specified GSM, which matters most for towels and bathrobes.',
        '<strong>Shade:</strong> colour compared between pieces and against the approved standard.',
        '<strong>Shrinkage and absorbency:</strong> checked where the buyer&rsquo;s requirements specify them.',
      ]],
      ['Product-specific checks', [
        '<strong>Towels:</strong> pile, selvedge and hem finish, borders and absorbency where specified.',
        '<strong>Bathrobes:</strong> size and fit, belt and loops, pockets and collar.',
        '<strong>Bedding, duvet covers and pillowcases:</strong> closures, seams and size.',
        '<strong>Quilts:</strong> filling distribution, quilting stitches and corners.',
        '<strong>Kitchen textiles:</strong> hems, hanging loops and print.',
      ]],
      ['Labels and packing', [
        'Care, size, fibre content and brand labels.',
        'Folding, inserts and presentation.',
        'Polybags, cartons, carton markings and assortment.',
      ]],
      ['How a home textile inspection is carried out', [
        '<strong>Before the visit:</strong> the specification, approved samples, packing instructions and sampling plan are confirmed.',
        '<strong>Quantity and packing:</strong> the quantity ready, carton count, carton markings and assortment are checked.',
        '<strong>Sample selection:</strong> cartons and pieces are drawn at random, following the agreed sampling plan.',
        '<strong>Product checks:</strong> appearance, workmanship, dimensions, weight and shade are checked piece by piece.',
        '<strong>Report:</strong> findings, defect counts and photographs are recorded and shared with the buyer.',
      ]],
      ['Common reasons for failure', [
        'Towels or bathrobes below the specified GSM.',
        'Sizes outside tolerance, often after washing or finishing.',
        'Shade differences between dye lots.',
        'Open hems, loose threads and broken stitches.',
        'Wrong labels, inserts or carton markings.',
      ], 'Many failures come from a small number of causes, and most can be caught earlier with a check during production.'],
    ],
    faqs: [
      ['Which inspection services cover home textiles?', 'Home textiles are inspected within the inspection services: most often a <a href="final-inspection.html">Final Inspection</a> before shipment, a <a href="during-production-inspection.html">During Production Inspection</a> for early checks, and <a href="100-percent-inspection-defect-sorting.html">100% Inspection and Defect Sorting</a> when defects must be sorted.'],
      ['Are home textiles a separate paid service?', 'No. Home textiles are covered within the inspection services, at the same rates.'],
      ['Can the checklist follow our own specification?', 'Yes. The checklist is built from the buyer&rsquo;s specification, approved samples and packing instructions.'],
    ],
    close: 'Home textiles are inspected within the seven inspection services, using a product-specific checklist built from the buyer&rsquo;s specification.',
  },
  {
    file: 'guide-socks-hosiery-inspection.html', cat: 'Garments', related: svcBy('final-inspection'),
    services: ['final-inspection', 'inline-inspection'],
    title: 'Socks and Hosiery Quality Inspection',
    desc: 'Common socks and hosiery defects and what a third-party inspection checks: knitting, size, toe closure, heel, elasticity, pairing, labels and packaging.',
    intro: 'Socks and hosiery have their own defect types, mostly linked to knitting, sizing and pairing. A sock that looks good lying flat can still fail on size, stretch or pairing, so it needs its own checklist.',
    parts: [
      ['Knitting and construction', [
        '<strong>Holes and dropped stitches:</strong> knitting faults that open further in wear, usually classified as major.',
        '<strong>Uneven or distorted rib:</strong> a cuff or rib that is twisted, loose or irregular.',
        '<strong>Toe closure:</strong> a bulky, open or uneven toe seam that affects comfort and appearance.',
        '<strong>Heel and toe construction:</strong> a heel pocket in the wrong position or of the wrong size.',
        '<strong>Yarn faults:</strong> thick or thin places, wrong yarn, or plating showing through.',
      ]],
      ['Size, fit and stretch', [
        '<strong>Size and length:</strong> foot length, leg length and width measured against the size chart.',
        '<strong>Elasticity and recovery:</strong> the cuff and leg stretch and return to shape as specified.',
        '<strong>Size marking:</strong> the size on the label or pack matches the actual sock.',
      ]],
      ['Appearance and pairing', [
        '<strong>Shade:</strong> both socks of a pair, and all pairs in a pack, match in colour.',
        '<strong>Pair matching:</strong> both socks are the same length, pattern and size.',
        '<strong>Pattern and logo:</strong> knitted designs, logos and grips are complete and correctly placed.',
        '<strong>Stains and loose threads:</strong> marks and untrimmed threads.',
      ]],
      ['Labels and packaging', [
        'Labels, header cards and hangers are correct and secure.',
        'Pack counts and assortments match the order.',
        'Polybags, inner boxes and carton markings follow the packing instructions.',
      ]],
      ['How a socks inspection is carried out', [
        '<strong>Before the visit:</strong> the size chart, approved samples, packing instructions and sampling plan are confirmed.',
        '<strong>Quantity and packing:</strong> the quantity ready, carton count, pack counts and assortment are checked.',
        '<strong>Sample selection:</strong> cartons and packs are drawn at random, following the agreed sampling plan.',
        '<strong>Product checks:</strong> each sock is checked for knitting, toe closure, size, stretch, shade and pairing.',
        '<strong>Report:</strong> findings, defect counts and photographs are recorded and shared with the buyer.',
      ]],
      ['Common reasons for failure', [
        'Holes and dropped stitches from knitting.',
        'Open or bulky toe closures.',
        'Foot length outside the size chart.',
        'Mismatched pairs, or mixed shades in one pack.',
        'Wrong header cards, labels or pack counts.',
      ], 'Most of these can be caught on the knitting and toe-closing machines, before the socks are packed.'],
    ],
    faqs: [
      ['When should socks be inspected?', 'A <a href="final-inspection.html">Final Inspection</a> checks packed goods before shipment. For new styles or large orders, <a href="inline-inspection.html">In-line Inspection</a> catches knitting and toe-closing problems while the machines are running.'],
      ['Are socks inspected using AQL?', 'Usually, yes. A sample is drawn from the lot and defects are counted against the agreed limits. See <a href="guide-aql-garment-inspection.html">Understanding AQL in Garment Inspection</a>.'],
    ],
    close: 'Findings are evaluated against the buyer&rsquo;s specification and the agreed defect classification.',
  },
  {
    file: 'guide-container-loading-unloading.html', cat: 'Container Loading &amp; Unloading', related: svcBy('container'),
    title: 'Container Loading and Unloading Inspection Checklist',
    desc: 'A checklist for container loading and unloading inspection: container condition, loading sequence, stacking, carton damage and photographs.',
    intro: 'Loading and unloading are the two points where the condition of a shipment can be recorded. The checks differ slightly at each end.',
    parts: [
      ['Container condition', ['Container identity', 'Cleanliness and dryness', 'Holes, leakage and visible damage', 'Odour and contamination', 'Floor, walls and doors', 'Seals']],
      ['During loading', ['Loading sequence', 'Handling', 'Stacking', 'Visible carton damage']],
      ['During unloading', ['Wet, crushed, torn or shifted cartons', 'Quantities as agreed', 'Photographs of findings']],
    ],
    close: 'A loading or unloading inspection records what was observed. It does not guarantee cargo safety and does not replace the responsibilities of the carrier or shipper.',
  },
  {
    file: 'guide-factory-assessment.html', cat: 'Factory Assessment', related: FACTORY,
    title: 'Factory Assessment and Quality Management',
    desc: 'What a factory assessment reviews, from capability and machinery to quality controls and production readiness, and how the assessment is carried out.',
    intro: 'A factory assessment gives a buyer a structured view of a manufacturer before or during a business relationship.',
    parts: [
      ['What is reviewed', ['Factory profile', 'Infrastructure', 'Production capability', 'Machinery', 'Manufacturing processes', 'Quality controls', 'Documentation', 'Defect management', 'Production readiness']],
      ['How it works', ['Define the scope with the client.', 'Visit the factory and review facilities, processes and records.', 'Report findings, gaps, risks and recommendations.']],
    ],
    close: 'A factory assessment is an independent evaluation against an agreed scope. It is not a certification, and no formal certificate is issued.',
  },
];

/* ---------- shared journey content ---------- */
const HOW_STEPS = [
  ['Enquiry', 'You share the service, product, factory location and preferred date.'],
  ['Coordination', 'Requirements, scope, schedule and quotation are agreed.'],
  ['Inspection', 'The agreed inspection or assessment is conducted.'],
  ['Reporting', 'Findings and photographic evidence are prepared and shared.'],
];
const howSteps = () => `<ol class="steps">
        ${HOW_STEPS.map(([h, p], i) => `<li class="reveal"${i ? ` style="--d:${i * 70}ms"` : ''}><h3>${h}</h3><p>${p}</p></li>`).join('\n        ')}
      </ol>`;
const PORTAL_FEATURES = [
  ['shield', 'Secure Report Library', 'Each client company sees only its own published reports.'],
  ['search', 'Easy Report Search', 'Find a report by number, style, factory, service or date.'],
  ['report', 'PDF Preview and Download', 'Open a report in the browser or download the PDF.'],
  ['bell', 'Report Notifications', 'Be told when a new report has been published for you.'],
];
const portalPromo = `<section class="section">
    <div class="container">
      <div class="portal-promo reveal">
        <div>
          <p class="eyebrow">Client Portal</p>
          <h2>Your inspection reports. All in one place.</h2>
          <p>Access your inspection reports securely, whenever you need them. The MK Textile Service Client Portal makes report management simple and convenient.</p>
          <div class="btn-row"><a class="btn btn--primary" href="client-login.html">Explore the Client Portal ${arrow}</a></div>
        </div>
        <ul class="portal-features">
          ${PORTAL_FEATURES.map(([ic, h, p]) => `<li><span class="icon-tile">${icon(ic)}</span><div><h3>${h}</h3><p>${p}</p></div></li>`).join('\n          ')}
        </ul>
      </div>
    </div>
  </section>`;
const productCoverage = (cls = 'section') => `<section class="${cls}">
    <div class="container">
      <div class="section-head reveal">
        <p class="eyebrow">Product Coverage</p>
        <h2>Products we inspect</h2>
        <p>Garments and home textiles are covered within the inspection services. They are not separate paid services.</p>
      </div>
      <div class="grid grid--2">
        <div class="card reveal"><span class="icon-tile">${icon('shirt')}</span><h3>Garments</h3>${list(GARMENT_PRODUCTS, 'chips')}</div>
        <div class="card reveal" style="--d:80ms"><span class="icon-tile">${icon('bed')}</span><h3>Home textiles</h3>${list(HOME_PRODUCTS, 'chips')}</div>
      </div>
    </div>
  </section>`;

/* ================= HOME ================= */
const tickerItems = ['Apparel', 'Denim', 'Woven Garments', 'Knitwear', 'Sportswear', 'Socks &amp; Hosiery', 'Children&rsquo;s Wear', 'Towels', 'Bathrobes', 'Bedding', 'Quilts', 'Kitchen Textiles'];
const tickerList = (hidden) => `<ul${hidden ? ' aria-hidden="true"' : ''}>${tickerItems.map((t) => `<li>${t}</li>`).join('')}</ul>`;
const guide = (file) => ARTICLES.find((a) => a.file === file);
// Home hero list, in the order and wording the client asked for (28 Nov 2026).
const HIGHLIGHTS = [
  ['clipboard', 'Inspection Services', 'From sample picking, production monitoring and inline to final inspection, defect sorting and container checks.'],
  ['shirt', 'Garments and Home Textiles', 'Apparel, denim, knitwear, sportswear, socks, towels, bedding and more.'],
  ['factory', 'Factory Assessment', 'Independent review of factory capability, quality controls and production readiness.'],
];
const articleCard = (a, d = 0) => `<a class="card topic reveal"${d ? ` style="--d:${d}ms"` : ''} href="${a.file}"><span class="tag">${a.cat}</span><h3>${a.title}</h3><p>${a.desc}</p><span class="link-arrow">Read guide ${arrow}</span></a>`;

page({
  file: 'index.html',
  title: 'Textile Inspection Services in Pakistan | MK Textile Service',
  description: 'Independent third-party inspection and factory assessment services in Pakistan: sample picking, production monitoring, final inspection, defect sorting and container inspection.',
  jsonld: {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: SITE,
    url: SITE_URL + '/',
    email: EMAIL,
    telephone: PHONE,
    address: { '@type': 'PostalAddress', addressLocality: 'Karachi', addressCountry: 'PK' },
    logo: SITE_URL + '/assets/img/logo.png',
    image: SITE_URL + '/assets/img/logo.png',
    sameAs: [LINKEDIN_URL],
    description: 'Independent third-party inspection and factory assessment services in Pakistan.',
    areaServed: { '@type': 'Country', name: 'Pakistan' },
    hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Inspection services', itemListElement: ALL.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: strip(s.name) } })) },
  },
  body: `<section class="hero">
    <svg class="hero-threads" viewBox="0 0 1440 360" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true">
      <path d="M0 300C240 220 420 340 720 250s480-190 720-120"/>
      <path d="M0 325C260 250 440 355 740 275s470-180 700-120" opacity=".7"/>
      <path d="M0 350C280 280 460 370 760 300s460-170 680-120" opacity=".45"/>
    </svg>
    <div class="container hero-grid">
      <div>
        <p class="eyebrow eyebrow--light">Independent third-party inspection</p>
        <h1>Textile Inspection Services <span class="accent">in Pakistan</span></h1>
        <p class="lead">Independent third-party inspection and factory assessment services supporting international buyers, brands and businesses in maintaining product quality and manufacturing standards in Pakistan.</p>
        <div class="btn-row">
          <a class="btn btn--teal" href="inspection-services.html">Our Services ${arrow}</a>
          <a class="btn btn--ghost" href="${enquiry()}">Request a Quotation</a>
        </div>
        <ul class="hero-points">
          <li>${icon('check')}30+ years of industry experience</li>
          <li>${icon('check')}Based in Karachi, Pakistan</li>
        </ul>
      </div>
      <ul class="hero-highlights" aria-label="What we offer">
        ${HIGHLIGHTS.map(([ic, h, p]) => `<li><span class="hl-icon">${icon(ic)}</span><div><h2>${h}</h2><p>${p}</p></div></li>`).join('\n        ')}
      </ul>
    </div>
  </section>

  <div class="ticker" aria-label="Products we inspect">
    <div class="ticker-track">${tickerList(false)}${tickerList(true)}</div>
  </div>

  <section class="section">
    <div class="container intro">
      <div class="reveal">
        <p class="eyebrow">About MK Textile Service</p>
        <h2>Experience you can trust. Quality you can rely on.</h2>
        <p class="lead">With 30+ years of industry experience, our approach is built on practical textile knowledge, hands-on quality assurance expertise and a strong understanding of manufacturing processes.</p>
        <a class="link-arrow" href="about.html">About the company ${arrow}</a>
      </div>
      <div class="stat-card reveal" style="--d:100ms">
        <p class="stat" data-count="30" data-suffix="+">30+</p>
        <p class="stat-label">Years of Industry Experience</p>
        <p>Independent inspections, honest findings, clear communication and dependable quality support.</p>
      </div>
    </div>
  </section>

  <section class="section section--alt">
    <div class="container">
      <div class="section-head reveal">
        <p class="eyebrow">Inspection Services</p>
        <h2>Seven inspection services, one clear report</h2>
        <p>Open a service to see when it is used, what is checked and its standard rate.</p>
      </div>
      <div class="grid grid--4">
        ${SERVICES.map((s) => `<a class="card reveal" href="${s.file}">
          <span class="icon-tile">${icon(s.icon)}</span>
          <h3>${s.name}</h3>
          <p>${s.short}</p>
          <span class="link-arrow">View details ${arrow}</span>
        </a>`).join('\n        ')}
        <a class="card card--cta reveal" href="inspection-services.html">
          <span class="icon-tile">${icon('listChecks')}</span>
          <h3>All Services &amp; Rates</h3>
          <p>Compare every service side by side, with its standard rate.</p>
          <span class="link-arrow">View all ${arrow}</span>
        </a>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="feature reveal">
        <span class="icon-tile">${icon('factory')}</span>
        <div>
          <p class="eyebrow">Separate Service</p>
          <h2>Factory Assessment</h2>
          <p>An independent assessment of a manufacturer&rsquo;s profile, infrastructure, production capability, quality controls, documentation and production readiness. It is not a certification.</p>
          <div class="btn-row">
            <a class="btn btn--primary" href="factory-assessment.html">View Factory Assessment ${arrow}</a>
            <a class="btn btn--outline" href="${enquiry('factory-assessment')}">Request a Quotation</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  ${productCoverage('section section--alt')}

  <section class="section">
    <div class="container">
      <div class="section-head reveal">
        <p class="eyebrow">Why Choose MK Textile Service</p>
        <h2>Professional, objective and reliable</h2>
      </div>
      <ul class="strengths reveal">
        <li>${icon('scale')}<div><h3>Independent Inspections</h3><p>Third-party and objective, tailored to each client&rsquo;s requirements.</p></div></li>
        <li>${icon('shield')}<div><h3>Honest Findings</h3><p>Results reported against the agreed specifications and criteria.</p></div></li>
        <li>${icon('report')}<div><h3>Clear Communication</h3><p>Clear reports supported by photographic evidence.</p></div></li>
        <li>${icon('users')}<div><h3>Dependable Support</h3><p>30+ years of industry experience behind every assignment.</p></div></li>
      </ul>
    </div>
  </section>

  <section class="section section--alt">
    <div class="container">
      <div class="section-head reveal">
        <p class="eyebrow">How It Works</p>
        <h2>From enquiry to report in four steps</h2>
      </div>
      ${howSteps()}
      <p class="after-grid reveal"><a class="link-arrow" href="how-it-works.html">How it works ${arrow}</a></p>
    </div>
  </section>

  ${portalPromo}

  <section class="section section--alt">
    <div class="container">
      <div class="section-head reveal">
        <p class="eyebrow">Knowledge Centre</p>
        <h2>Practical inspection guides</h2>
      </div>
      <div class="grid grid--3">
        ${['guide-inspection-services-explained.html', 'guide-aql-garment-inspection.html', 'guide-container-loading-unloading.html'].map((f, i) => articleCard(guide(f), i * 70)).join('\n        ')}
      </div>
      <p class="after-grid reveal"><a class="link-arrow" href="knowledge-centre.html">All guides ${arrow}</a></p>
    </div>
  </section>

  ${ctaBand(
    'Request a quotation',
    'Tell us the service, product, factory city and preferred date. We review every enquiry and reply with a quotation.',
    `<a class="btn btn--teal" href="${enquiry()}">Request a Quotation ${arrow}</a>`
  )}`,
});

/* ================= INSPECTION SERVICES OVERVIEW ================= */
const rateRow = (s) => `<tr><th scope="row"><a href="${s.file}">${s.name}</a></th><td>US$${s.rate} ${s.fixed ? 'Fixed Fee' : 'per Man-Day'}</td></tr>`;

page({
  file: 'inspection-services.html',
  title: 'Inspection Services in Pakistan | Standard Service Rates | MK Textile Service',
  description: 'Seven third-party inspection services in Pakistan: Sample Picking, Production Monitoring, Final Inspection, During Production Inspection, In-line Inspection, 100% Inspection and Defect Sorting, and Container Loading and Unloading, with standard rates.',
  body: `${pageHero({
    trail: [['Inspection Services']],
    eyebrow: 'Inspection Services',
    h1: 'Inspection Services in Pakistan',
    lead: 'Seven inspection services covering an order from sample selection and production to final inspection, sorting and container loading and unloading. Factory Assessment is offered separately.',
    buttons: `<a class="btn btn--outline" href="#rates">Standard service rates</a>`,
  })}
  <section class="section">
    <div class="container">
      <div class="grid grid--2">
        ${SERVICES.map((s, i) => `<article class="card service-card reveal"${i % 2 ? ' style="--d:80ms"' : ''}>
          <div class="service-card-head"><span class="icon-tile">${icon(s.icon)}</span><div><h2>${s.name}</h2><p class="card-rate">${price(s)}</p></div></div>
          <p>${s.short}</p>
          <div class="btn-row"><a class="btn btn--primary" href="${s.file}">View Details ${arrow}</a><a class="btn btn--outline" href="${enquiry(s.key)}">Request a Quotation</a></div>
        </article>`).join('\n        ')}
      </div>
    </div>
  </section>
  ${productCoverage('section section--alt')}
  <section class="section" id="rates">
    <div class="container">
      <div class="section-head reveal">
        <p class="eyebrow">Rates</p>
        <h2>Standard service rates</h2>
        <p>Rates are in US dollars.</p>
      </div>
      <div class="rates reveal">
        <table>
          <thead><tr><th scope="col">Service</th><th scope="col">Standard rate</th></tr></thead>
          <tbody>
            ${ALL.map(rateRow).join('\n            ')}
          </tbody>
        </table>
      </div>
      <div class="reveal" style="margin-top:22px">
        ${note('How rates apply', RATE_NOTE, 'tag')}
      </div>
    </div>
  </section>
  ${ctaBand(
    'Need to evaluate a manufacturer?',
    'Factory Assessment is a separate service covering capability, quality controls and production readiness.',
    `<a class="btn btn--teal" href="factory-assessment.html">Factory Assessment ${arrow}</a>`
  )}`,
});

/* ================= SERVICE PAGES ================= */
const svcTitle = (s, extra) => `${s.name} in Pakistan${extra ? ' | ' + extra : ''} | MK Textile Service`;

servicePage({
  svc: svcBy('sample-picking'),
  title: svcTitle(svcBy('sample-picking'), 'Random Sample Selection'),
  description: 'Independent sample picking in Pakistan: random selection of samples from factory production or available stock, with identification, quantity, selection procedure and photographs. US$100 fixed fee.',
  eyebrow: 'Inspection Services',
  intro: 'Random selection of samples from factory production or available stock, identified, counted and recorded so that the samples represent the goods.',
  when: ['Samples are needed for laboratory testing.', 'Approval or reference samples must be drawn from bulk production.', 'Shipment samples must be selected independently of the factory.', 'Samples are required from available stock.'],
  scope: ['Random selection from factory production or available stock', 'Identification of style, colour, size and order reference', 'Sample quantity as agreed', 'Selection procedure as agreed with the client', 'Labelling and sealing where applicable', 'Photographic records where applicable'],
  products: PRODUCTS,
  checkpoints: ['Order and style reference', 'Lot or stock the samples are drawn from', 'Random selection method', 'Sample quantity', 'Sample identification and labelling', 'Packing and sealing where applicable', 'Handover or dispatch details where agreed'],
  procedure: [['Confirm requirements', 'Style, quantity, selection method and destination are agreed.'], ['Factory visit', 'The inspector attends the factory or stock location.'], ['Random selection', 'Samples are drawn at random from the agreed goods.'], ['Identify and record', 'Samples are identified, counted, labelled and photographed.'], ['Handover', 'Samples are handed over or dispatched as agreed.'], ['Record shared', 'The sample picking record is shared with you.']],
  deliverables: ['Sample picking record with quantities and identification', 'Selection procedure followed', 'Photographs where applicable', 'Handover or dispatch details where agreed'],
});

servicePage({
  svc: svcBy('production-monitoring'),
  title: svcTitle(svcBy('production-monitoring'), 'Garment and Home Textile Production'),
  description: 'Production monitoring in Pakistan through agreed factory visits: production progress, workmanship, quality performance, recurring defects, corrective actions and delivery progress. US$200 per man-day.',
  eyebrow: 'Inspection Services',
  intro: 'Agreed visits during manufacturing that follow production progress, workmanship, quality performance, recurring defects, corrective actions and delivery progress.',
  when: ['Large or long-running orders.', 'A new factory or a new product.', 'Delivery dates are critical.', 'Quality problems have been seen on earlier orders.'],
  scope: ['Production progress against the plan', 'Workmanship', 'Quality performance', 'Recurring defects and quality trends', 'Corrective actions taken by the factory', 'Delivery progress', 'Visits at the agreed frequency'],
  products: PRODUCTS,
  checkpoints: ['Production plan and output', 'Workmanship, stitching and construction', 'Measurements', 'Recurring defects', 'Corrective actions and follow-up', 'Quality risks and production issues', 'Delivery progress against the agreed schedule'],
  procedure: [['Agree the scope', 'Checkpoints and visit frequency are agreed.'], ['Scheduled visits', 'The factory is visited at the agreed points.'], ['Monitor and record', 'Progress, workmanship and defects are recorded.'], ['Follow up', 'Corrective actions are checked on the next visit.'], ['Visit report', 'A report with photographs follows each visit.'], ['Delivery status', 'Delivery progress is tracked against the schedule.']],
  deliverables: ['Monitoring report after each visit', 'Production progress and delivery status', 'Defect trends and corrective action follow-up', 'Photographs'],
  extra: [`<section class="reveal">
          ${note('How it differs from a During Production Inspection', 'Production Monitoring follows the order over several agreed visits. A During Production Inspection is a single inspection of work in progress at one point in production.', 'activity')}
        </section>`],
});

servicePage({
  svc: svcBy('final-inspection'),
  title: svcTitle(svcBy('final-inspection'), 'AQL Inspection Before Shipment'),
  description: 'Final inspection in Pakistan of completed goods: workmanship, measurements, appearance, labelling, quantity, packing and agreed AQL requirements, with defect classification and photographs. US$200 per man-day.',
  eyebrow: 'Inspection Services',
  intro: 'Inspection of completed goods against the agreed specifications and AQL requirements, covering workmanship, measurements, appearance, labelling, quantity and packing.',
  when: ['Production is complete and the goods are packed or mostly packed.', 'Before goods are released for shipment.', 'The buyer requires an independent result against the agreed AQL.'],
  scope: ['Completed goods', 'Workmanship', 'Measurements', 'Appearance', 'Labelling', 'Quantity', 'Packing', 'Agreed AQL requirements'],
  products: PRODUCTS,
  checkpoints: ['Quantity and packing against the order', 'Random sample drawn as per the agreed AQL', 'Workmanship and construction', 'Measurements against the size specification', 'Appearance, colour and shade', 'Labels, care labels and markings', 'Carton marking and packing', 'Defect classification: critical, major and minor'],
  procedure: [['Confirm order details', 'Specifications, AQL and acceptance criteria are agreed.'], ['Quantity and packing', 'Quantity and packing are checked against the order.'], ['Random sample', 'A random sample is drawn as per the agreed AQL.'], ['Inspect the sample', 'Workmanship, measurements, appearance and labelling are checked.'], ['Classify defects', 'Findings are classified as critical, major or minor.'], ['Report', 'The result is reported with photographs.']],
  deliverables: ['Inspection report with findings against the agreed criteria', 'Defect classification', 'Photographs', 'Result based on the agreed AQL'],
});

servicePage({
  svc: svcBy('during-production'),
  title: svcTitle(svcBy('during-production'), 'Work in Progress Inspection'),
  description: 'During production inspection in Pakistan: work in progress, workmanship, measurements, construction and appearance, with early identification of recurring defects. US$200 per man-day.',
  eyebrow: 'Inspection Services',
  intro: 'A single inspection of work in progress, carried out once bulk production is under way, to check workmanship, measurements, construction and appearance and to find recurring defects early.',
  when: ['Bulk production has started and part of the order is complete.', 'Quality must be confirmed before production finishes.', 'There is a risk of recurring defects.'],
  scope: ['Work in progress and finished pieces available', 'Workmanship', 'Measurements', 'Construction', 'Appearance', 'Early identification of recurring defects'],
  products: PRODUCTS,
  checkpoints: ['Production status and quantity completed', 'Workmanship and stitching', 'Measurements', 'Construction and assembly', 'Appearance, colour and shade', 'Trims, labels and accessories', 'Recurring defects'],
  procedure: [['Confirm the order', 'Specifications and the production stage are agreed.'], ['Factory visit', 'The factory is visited while production is running.'], ['Inspect', 'Work in progress and finished pieces are inspected.'], ['Recurring defects', 'Repeated defects are identified and recorded.'], ['Share findings', 'Findings are explained so corrections can start early.'], ['Report', 'The report is shared with photographs.']],
  deliverables: ['Inspection report of work in progress', 'Recurring defects identified', 'Photographs', 'Points for corrective action'],
  extra: [`<section class="reveal">
          ${note('How it differs from Production Monitoring', 'A During Production Inspection is one inspection at one point in production. Production Monitoring follows the order over several agreed visits.', 'scissors')}
        </section>`],
});

servicePage({
  svc: svcBy('inline-inspection'),
  title: svcTitle(svcBy('inline-inspection'), 'Production Line Inspection'),
  description: 'In-line inspection in Pakistan: cutting, stitching, finishing and packing checked on the production line, with defects traced to their source and corrected while production runs. US$200 per man-day.',
  eyebrow: 'Inspection Services',
  intro: 'The production line is checked stage by stage while it runs: cutting, stitching, finishing and packing. Defects are traced to the operation that causes them and corrected on the line, before they spread through the order.',
  when: ['A new style, factory or production line is starting.', 'Earlier orders showed workmanship or measurement problems.', 'Defects must be stopped at source rather than sorted out later.'],
  scope: ['Cutting', 'Stitching and assembly', 'Finishing, pressing and trimming', 'Packing', 'Operator and process checks on the line', 'Defects traced to their source'],
  products: PRODUCTS,
  checkpoints: ['Approved sample and specifications on the line', 'Cutting accuracy and panel checks', 'Stitching, seams and workmanship by operation', 'Measurements at key stages', 'Finishing, pressing and trimming', 'Labels, trims and accessories', 'Packing method', 'Corrective actions agreed and followed up'],
  procedure: [['Confirm the order', 'Specifications, the approved sample and the production stage are agreed.'], ['Visit the line', 'The factory is visited while the production line is running.'], ['Check each stage', 'Output is checked at cutting, stitching, finishing and packing.'], ['Trace defects', 'Each defect is traced to the operation or operator causing it.'], ['Correct on the line', 'Findings are raised with the line supervisor so corrections start at once.'], ['Report', 'The report is shared with photographs and the corrective actions agreed.']],
  deliverables: ['In-line inspection report by production stage', 'Defects traced to their source', 'Photographs', 'Corrective actions agreed with the factory'],
  extra: [`<section class="reveal">
          ${note('How it differs from During Production Inspection', 'A During Production Inspection checks a sample of work in progress at one point in production. In-line Inspection checks the running production line, stage by stage, so problems are corrected where they start.', 'layers')}
        </section>`],
});

servicePage({
  svc: svcBy('defect-sorting'),
  title: svcTitle(svcBy('defect-sorting'), 'Full Piece Inspection'),
  description: '100% inspection and defect sorting in Pakistan: full-piece inspection within the agreed scope, defect identification, segregation, sorting, counting and recording of acceptable and defective pieces. US$200 per man-day.',
  eyebrow: 'Inspection Services',
  intro: 'Full piece-by-piece inspection within the agreed scope, identifying defects, segregating and sorting the goods, and counting and recording acceptable and defective pieces.',
  when: ['A final inspection found defects above the agreed limit.', 'Goods must be sorted before shipment.', 'The buyer requires every piece to be checked.'],
  scope: ['Full-piece inspection within the agreed scope', 'Defect identification', 'Segregation', 'Sorting', 'Counting', 'Recording acceptable and defective pieces'],
  products: PRODUCTS,
  checkpoints: ['Agreed defect list and acceptance criteria', 'Piece-by-piece inspection', 'Segregation and marking of defective pieces', 'Count of acceptable pieces', 'Count of defective pieces by defect type', 'Repacking of acceptable pieces where agreed'],
  procedure: [['Agree the scope', 'Defect list, quantity and manpower are agreed.'], ['Set up', 'An inspection and sorting area is arranged at the factory.'], ['Inspect every piece', 'Each piece is checked against the defect list.'], ['Segregate', 'Defective pieces are separated and marked.'], ['Count and record', 'Acceptable and defective pieces are counted.'], ['Report', 'The sorting record is shared with photographs.']],
  deliverables: ['Sorting report with counts', 'Defect types found', 'Record of acceptable and defective quantities', 'Photographs'],
  extra: [`<section class="reveal">
          ${note('Duration and manpower', 'The time needed depends on the quantity, the defect list and the manpower agreed for the job. This is confirmed in the quotation.', 'users')}
        </section>`],
});

servicePage({
  svc: svcBy('container'),
  title: svcTitle(svcBy('container')),
  description: 'Container loading and unloading inspection in Pakistan as one service: container condition, cleanliness, carton condition, quantity, loading sequence, handling, stacking, unloading condition, discrepancies and photographs. US$200 per man-day.',
  eyebrow: 'Inspection Services',
  intro: 'One service covering the container and cartons at loading and at unloading, recording the condition of the container, the goods and how they were handled.',
  when: ['Goods are being loaded for export.', 'A shipment is being unloaded and its condition must be recorded.', 'Quantities and carton condition need an independent record.'],
  scope: ['Container condition', 'Cleanliness', 'Carton condition', 'Quantity', 'Loading sequence', 'Handling', 'Stacking', 'Unloading condition', 'Discrepancies', 'Photographs'],
  checkpoints: ['Container identity and seal details', 'Cleanliness and dryness', 'Holes, leakage and visible damage', 'Floor, walls, roof, doors and locking arrangement', 'Carton identification and quantities as agreed', 'Loading sequence, handling and stacking', 'Wet, crushed, torn or shifted cartons on unloading', 'Quantity discrepancies where agreed'],
  procedure: [['Confirm details', 'Booking, cartons, quantities and timing are agreed.'], ['Container check', 'The empty or arriving container is inspected.'], ['Loading or unloading', 'Handling, sequence and stacking are observed.'], ['Cartons and quantity', 'Carton condition and quantities are recorded.'], ['Seal', 'Seal details are recorded where applicable.'], ['Report', 'The loading or unloading report is shared with photographs.']],
  deliverables: ['Loading or unloading report', 'Container and carton condition', 'Quantities and discrepancies', 'Photographs and seal details'],
  extra: [`<section class="reveal">
          ${note('Scope of the service', 'A container loading or unloading inspection records what was observed at the time. It does not guarantee cargo safety and does not replace the responsibilities of the carrier or shipper.', 'truck')}
        </section>`],
});

servicePage({
  svc: FACTORY,
  parent: false,
  title: 'Factory Assessment in Pakistan | Independent Manufacturer Assessment | MK Textile Service',
  description: 'Independent factory assessment in Pakistan: factory profile, infrastructure, production capability, machinery, manufacturing processes, quality controls, documentation, defect management and production readiness. US$300 per man-day. Not a certification.',
  eyebrow: 'Factory Assessment',
  intro: 'An independent assessment of a manufacturer covering its profile, infrastructure, production capability, quality controls and readiness to meet buyer requirements. It is not a certification.',
  when: ['Selecting a new supplier.', 'Before placing a large or first order.', 'Reviewing an existing supplier.'],
  scope: ['Factory profile', 'Infrastructure', 'Production capability', 'Machinery', 'Manufacturing processes', 'Quality controls', 'Documentation', 'Defect management', 'Production readiness'],
  checkpoints: ['Capacity and production lines', 'Machinery condition and maintenance', 'Process flow and workmanship controls', 'Incoming material checks', 'In-process and final quality checks', 'Records and documentation', 'Readiness for the planned order'],
  procedure: [['Enquiry', 'You send the factory details and what you need assessed.'], ['Confirm scope', 'The assessment scope and criteria are agreed.'], ['Schedule', 'The factory location and visit date are confirmed.'], ['Factory visit', 'Facilities, processes and records are reviewed on site.'], ['Observations', 'Observations are recorded with photographs.'], ['Report', 'The assessment report is shared privately with you.']],
  deliverables: ['Assessment report with observations', 'Strengths, gaps and risks', 'Photographs', 'Report shared privately'],
  extra: [`<section class="reveal">
          ${note('Not a certification', 'A factory assessment is an independent assessment against a scope agreed with the client. It is not a certification, and no formal certificate is issued.', 'shield')}
        </section>`],
});

/* ================= HOW IT WORKS ================= */
page({
  file: 'how-it-works.html',
  title: 'How It Works | From Enquiry to Inspection Report | MK Textile Service',
  description: 'How an inspection with MK Textile Service works: enquiry, coordination and quotation, inspection, and reporting with photographs shared through the Client Portal.',
  body: `${pageHero({
    trail: [['How It Works']],
    eyebrow: 'How It Works',
    h1: 'From enquiry to report',
    lead: 'Every inspection follows the same four steps, from your enquiry to a clear report with photographic evidence.',
    iconName: 'route',
    buttons: `<a class="btn btn--primary" href="${enquiry()}">Request a Quotation ${arrow}</a>`,
  })}
  <section class="section">
    <div class="container">
      ${howSteps()}
    </div>
  </section>
  <section class="section section--alt">
    <div class="container detail">
      <div class="detail-main">
        ${block('1. Enquiry', list(['Choose the service you need.', 'Tell us the product, the factory or inspection city and your preferred date.', 'Attach a specification, order sheet or tech pack if you have one.', 'You receive an enquiry reference and an acknowledgement by email.'], 'checks'))}
        ${block('2. Coordination', list(['We review the enquiry and confirm the requirements.', 'Scope, schedule and manpower are agreed.', 'A quotation is sent to you.', 'The inspection is booked only after you confirm the quotation.'], 'checks'))}
        ${block('3. Inspection', list(['The agreed inspection or assessment is carried out at the factory or location.', 'Findings are recorded against the agreed criteria.', 'Photographs are taken as evidence.'], 'checks'))}
        ${block('4. Reporting', list(['Findings and photographic evidence are prepared in a clear report.', 'The report is shared with you by email.', 'Clients with a portal account can also view and download published reports in the Client Portal.'], 'checks'))}
      </div>
      <aside class="detail-aside">
        <div class="aside-card">
          <h2>Start with an enquiry</h2>
          <p>One form covers every service. Choose the service, add your details and send.</p>
          <a class="btn btn--primary btn--block" href="${enquiry()}">Request a Quotation ${arrow}</a>
        </div>
        <div class="aside-card">
          <h2>Client Portal</h2>
          <p>Your published inspection reports, secure and in one place.</p>
          <a class="btn btn--outline btn--block" href="client-login.html">Client Login</a>
        </div>
      </aside>
    </div>
  </section>`,
});

/* ================= CLIENT LOGIN ================= */
page({
  file: 'client-login.html',
  noindex: true,
  title: 'Client Login | MK Textile Service Client Portal',
  description: 'Secure access to your published inspection reports in the MK Textile Service Client Portal.',
  body: `${pageHero({
    trail: [['Client Login']],
    eyebrow: 'Client Portal',
    h1: 'Client Login',
    lead: 'The MK Textile Service Client Portal gives each client company secure access to its own published inspection reports.',
    iconName: 'lock',
  })}
  <section class="section">
    <div class="container detail">
      <div class="detail-main">
        ${block('What the portal offers', `<ul class="portal-features portal-features--page">
            ${PORTAL_FEATURES.map(([ic, h, p]) => `<li><span class="icon-tile">${icon(ic)}</span><div><h3>${h}</h3><p>${p}</p></div></li>`).join('\n            ')}
          </ul>`)}
        <section class="reveal">
          ${note('Accounts are issued by MK Textile Service', 'There is no public registration. MK Textile Service creates an account for each client company and its users and sends the login details by email.', 'lock')}
        </section>
      </div>
      <aside class="detail-aside">
        <div class="aside-card">
          <h2>Portal access</h2>
          <p>Sign in with the email address and password set up for your account.</p>
          <a class="btn btn--primary btn--block" href="${PORTAL_URL}">${icon('lock')}Sign in to Portal ${arrow}</a>
          <p class="aside-sub">No account yet, or need a report now?</p>
          <a class="btn btn--outline btn--block" href="${enquiry()}">Contact Us</a>
          <a class="btn btn--outline btn--block" href="${WA_URL}" data-whatsapp>Chat on WhatsApp</a>
        </div>
      </aside>
    </div>
  </section>`,
});

/* ================= ABOUT ================= */
page({
  file: 'about.html',
  title: 'About MK Textile Service | Third-Party Textile Inspection in Pakistan',
  description: 'MK Textile Service provides independent third-party inspection and factory assessment services in Pakistan, built on 30+ years of industry experience.',
  body: `${pageHero({
    trail: [['About Us']],
    eyebrow: 'About MK Textile Service',
    h1: 'Experience You Can Trust. Quality You Can Rely On.',
    lead: 'MK Textile Service provides independent third-party inspection and factory assessment services in Pakistan, supporting international buyers, brands and businesses in maintaining product quality and production standards.',
  })}
  <section class="section">
    <div class="container detail">
      <div class="detail-main prose">
        <section class="reveal">
          <h2>Who we are</h2>
          <p>With 30+ years of industry experience, our approach is built on practical textile knowledge, hands-on quality assurance expertise and a strong understanding of manufacturing processes.</p>
          <p>We understand that product quality is not just about identifying defects. It is about understanding specifications, monitoring production and ensuring that products meet agreed requirements before shipment.</p>
          <p>From sample picking, production monitoring and final inspection to 100% inspection and defect sorting, container loading and unloading inspection and factory assessment, we provide professional, objective and reliable services for garments and home textiles, tailored to each client&rsquo;s requirements.</p>
        </section>
        <section class="reveal">
          <h2>Our commitment</h2>
          <p>Our commitment is simple: independent inspections, honest findings, clear communication and dependable quality support.</p>
          ${list(['Independent inspections', 'Honest findings', 'Clear communication', 'Dependable quality support'], 'checks checks--2')}
        </section>
        <section class="reveal">
          <h2>Our services</h2>
          <div class="grid grid--2">
            ${ALL.map((s) => `<a class="card" href="${s.file}"><span class="icon-tile">${icon(s.icon)}</span><h3>${s.name}</h3><p>${s.short}</p><span class="link-arrow">View details ${arrow}</span></a>`).join('\n            ')}
          </div>
        </section>
      </div>
      <aside class="detail-aside">
        <div class="stat-card">
          <p class="stat" data-count="30" data-suffix="+">30+</p>
          <p class="stat-label">Years of Industry Experience</p>
        </div>
        <div class="aside-card">
          <h2>Discuss your inspection requirements</h2>
          <p>Send the service, product, factory city and preferred date through the enquiry form.</p>
          <a class="btn btn--primary btn--block" href="${enquiry()}">Request a Quotation ${arrow}</a>
        </div>
      </aside>
    </div>
  </section>`,
});

/* ================= KNOWLEDGE CENTRE ================= */
const FAQS = [
  ['Which products do you inspect?', `Garments (${GARMENT_PRODUCTS.join(', ').toLowerCase()}) and home textiles (${HOME_PRODUCTS.join(', ').toLowerCase()}). These are covered within the inspection services. We also inspect containers and cartons at loading and unloading.`],
  ['Which inspection services do you offer?', `${SERVICES.map((s) => s.name).join(', ').replace(/, ([^,]*)$/, ' and $1')}. Factory Assessment is offered as a separate service.`],
  ['How much does an inspection cost?', `Sample Picking is US$100 as a fixed fee. Production Monitoring, Final Inspection, During Production Inspection, In-line Inspection, 100% Inspection &amp; Defect Sorting and Container Loading &amp; Unloading Inspection are US$200 per man-day. Factory Assessment is US$300 per man-day. ${RATE_NOTE}`],
  ['How are the sampling plan and acceptance criteria decided?', 'The scope, sampling plan and acceptance criteria are agreed with the client for each inspection. There is no single universal setting applied to every order.'],
  ['Is my inspection booked when I send an enquiry?', 'No. Every enquiry is reviewed first and a quotation is sent. The inspection is booked only after you confirm the quotation.'],
  ['Is a factory assessment a certification?', 'No. It is an independent assessment against a scope agreed with the client. No formal certificate is issued.'],
];
const CATS = [...new Set(ARTICLES.map((a) => a.cat))];

page({
  file: 'knowledge-centre.html',
  title: 'Knowledge Centre | Textile Inspection Guides &amp; FAQs | MK Textile Service',
  description: 'Textile inspection guides and frequently asked questions on inspection services, AQL sampling, garment defects, defect sorting, home textiles, container checks and factory assessment.',
  jsonld: {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map(([q, a]) => ({ '@type': 'Question', name: strip(q), acceptedAnswer: { '@type': 'Answer', text: strip(a) } })),
  },
  body: `${pageHero({
    trail: [['Knowledge Centre']],
    eyebrow: 'Knowledge Centre',
    h1: 'Inspection guides and FAQs',
    lead: 'Short, practical guides on textile inspection, and answers to common questions.',
    iconName: 'book',
  })}
  <section class="section">
    <div class="container">
      ${CATS.map((cat) => `<div class="kc-group">
        <h2 class="kc-cat reveal">${cat}</h2>
        <div class="grid grid--3">
          ${ARTICLES.filter((a) => a.cat === cat).map((a) => articleCard(a)).join('\n          ')}
        </div>
      </div>`).join('\n      ')}
      <div class="reveal" style="margin-top:36px">
        ${note('Educational content', 'These guides are general educational material. They are not a substitute for the full text of any standard or for buyer-specific inspection criteria.', 'book')}
      </div>
    </div>
  </section>
  <section class="section section--alt">
    <div class="container">
      <div class="section-head reveal">
        <p class="eyebrow">FAQs</p>
        <h2>Frequently asked questions</h2>
      </div>
      <div class="faq reveal">
        ${FAQS.map(([q, a]) => `<details><summary>${q}${icon('chevron')}</summary><div class="answer"><p>${a}</p></div></details>`).join('\n        ')}
      </div>
    </div>
  </section>`,
});

for (const a of ARTICLES) {
  page({
    file: a.file,
    section: 'knowledge-centre.html',
    title: `${a.title} | MK Textile Service`,
    description: a.desc,
    jsonld: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article',
          headline: strip(a.title),
          description: strip(a.desc),
          author: { '@type': 'Organization', name: SITE },
          publisher: { '@type': 'Organization', name: SITE },
        },
        ...(a.faqs ? [{
          '@type': 'FAQPage',
          mainEntity: a.faqs.map(([q, ans]) => ({ '@type': 'Question', name: strip(q), acceptedAnswer: { '@type': 'Answer', text: strip(ans) } })),
        }] : []),
      ],
    },
    body: `${pageHero({
      trail: [['Knowledge Centre', 'knowledge-centre.html'], [a.title]],
      eyebrow: a.cat,
      h1: a.title,
      lead: a.intro,
    })}
  <section class="section">
    <div class="container detail">
      <article class="detail-main">
        ${a.parts.map(([h, items, lead]) => block(h, list(items, 'checks'), lead)).join('\n        ')}
        ${a.faqs ? block('Frequently asked questions', `<div class="faq">
            ${a.faqs.map(([q, ans]) => `<details><summary>${q}${icon('chevron')}</summary><div class="answer"><p>${ans}</p></div></details>`).join('\n            ')}
          </div>`) : ''}
        <section class="reveal">
          ${note('Keep in mind', a.close, 'bulb')}
        </section>
      </article>
      <aside class="detail-aside">
        <div class="aside-card">
          <h2>Related service</h2>
          <p>${a.related.name}: ${a.related.short}</p>
          <a class="btn btn--primary btn--block" href="${a.related.file}">View Service ${arrow}</a>
          <a class="btn btn--outline btn--block" href="${enquiry(a.related.key)}">Request a Quotation</a>
        </div>
        <div class="aside-links">
          <h2>More guides</h2>
          <ul>
            ${ARTICLES.filter((o) => o !== a).slice(0, 5).map((o) => `<li><a href="${o.file}">${o.title}${icon('arrow')}</a></li>`).join('\n            ')}
          </ul>
        </div>
      </aside>
    </div>
  </section>`,
  });
}

/* ================= CONTACT ================= */
// Multi-select dropdown: a button that opens a list of checkboxes. The chosen
// values travel in one hidden field, joined by commas (see main.js).
const multiSelect = (id, name, placeholder, groups) => `<div class="ms" data-ms data-placeholder="${placeholder}">
                <button type="button" class="ms-trigger" id="${id}" aria-haspopup="true" aria-expanded="false" aria-controls="${id}-list">
                  <span class="ms-label is-empty" data-ms-label>${placeholder}</span><span class="ms-count" data-ms-count hidden></span>${icon('chevron')}
                </button>
                <input type="hidden" name="${name}" value="" required data-ms-value>
                <div class="ms-panel" id="${id}-list" role="group" aria-labelledby="${id}-lbl" hidden>
                  ${groups.map(([title, items]) => `${title ? `<p class="ms-group">${title}</p>` : ''}
                  ${items.map(([value, label, key]) => `<label class="ms-opt"><input type="checkbox" value="${value}"${key ? ` data-key="${key}"` : ''}><span class="ms-box">${icon('check')}</span><span>${label}</span></label>`).join('\n                  ')}`).join('')}
                  <div class="ms-foot"><button type="button" class="ms-clear" data-ms-clear>Clear</button><button type="button" class="ms-done" data-ms-done>Done</button></div>
                </div>
              </div>`;

const field = (id, label, input, { req = false, hint = '', error = '', full = false } = {}) => `<div class="field${full ? ' field--full' : ''}">
              <label for="${id}" id="${id}-lbl">${label} ${req ? '<span class="req">*</span>' : '<span class="opt">(optional)</span>'}</label>
              ${input}${hint ? `\n              <span class="hint">${hint}</span>` : ''}${error ? `\n              <span class="error">${error}</span>` : ''}
            </div>`;

page({
  file: 'contact.html',
  title: 'Get in Touch | Request a Quotation | MK Textile Service',
  description: 'Request a quotation from MK Textile Service for inspection or factory assessment in Pakistan. One enquiry form for all eight services.',
  body: `${pageHero({
    trail: [['Get in Touch']],
    eyebrow: 'Get in Touch',
    h1: 'Request a quotation',
    lead: 'One enquiry form covers every service. Each enquiry receives a reference number and is reviewed before a quotation is sent.',
  })}
  <section class="section">
    <div class="container contact-grid">
      <div class="contact-list">
        <div class="contact-item reveal">
          <span class="icon-tile">${icon('mail')}</span>
          <div><h3>Email</h3><p><a href="mailto:${EMAIL}" translate="no">${EMAIL}</a></p><a class="link-arrow" href="#enquiry">Use the enquiry form ${arrow}</a></div>
        </div>
        <div class="contact-item reveal">
          <span class="icon-tile">${icon('chat')}</span>
          <div><h3>WhatsApp</h3><p><a href="${WA_URL}" data-whatsapp translate="no">${PHONE_DISPLAY}</a></p><a class="link-arrow" href="${WA_URL}" data-whatsapp>Chat on WhatsApp ${arrow}</a></div>
        </div>
        <div class="contact-item reveal">
          <span class="icon-tile">${icon('linkedin')}</span>
          <div><h3>LinkedIn</h3><p translate="no">MK Textile Service</p><a class="link-arrow" href="${LINKEDIN_URL}" target="_blank" rel="noopener">Follow us on LinkedIn ${arrow}</a></div>
        </div>
        <div class="contact-item reveal">
          <span class="icon-tile">${icon('pin')}</span>
          <div><h3>Location</h3><p>Based in Karachi, Pakistan</p></div>
        </div>
        <div class="contact-item reveal">
          <span class="icon-tile">${icon('globe')}</span>
          <div><h3>Website</h3><p translate="no">mktextileservice.com</p></div>
        </div>
      </div>

      <div class="form-card reveal" id="enquiry">
        <h2>Enquiry form</h2>
        <p>Fields marked <span class="req">*</span> are required.</p>
        <form id="enquiry-form" action="send.php" data-fallback="${FORM_ACTION}" method="POST" enctype="multipart/form-data" novalidate>
          <input type="hidden" name="_subject" value="Website enquiry">
          <input type="hidden" name="_template" value="table">
          <input type="hidden" name="_captcha" value="false">
          <input type="hidden" name="_next" value="${SITE_URL}/thank-you">
          <input type="hidden" name="_autoresponse" value="">
          <input type="hidden" name="Enquiry reference" value="">
          <div class="form-grid">
            ${field('f-name', 'Full Name', '<input id="f-name" name="Full name" type="text" autocomplete="name" required>', { req: true, error: 'Please enter your full name.' })}
            ${field('f-company', 'Company Name', '<input id="f-company" name="Company name" type="text" autocomplete="organization" required>', { req: true, error: 'Please enter your company name.' })}
            ${field('f-email', 'Email Address', '<input id="f-email" name="email" type="email" autocomplete="email" required>', { req: true, error: 'Please enter a valid email address.' })}
            ${field('f-country', 'Country', '<input id="f-country" name="Country" type="text" autocomplete="country-name" required>', { req: true, error: 'Please enter your country.' })}
            ${field('f-service', 'Service Required', multiSelect('f-service', 'Service required', 'Select one or more services', [['', ALL.map((s) => [strip(s.name), s.name, s.key])]]), { req: true, error: 'Please choose at least one service.' })}
            ${field('f-city', 'Factory / Inspection City', '<input id="f-city" name="Factory / inspection city" type="text" placeholder="e.g. Karachi" required>', { req: true, error: 'Please enter the factory or inspection city.' })}
            ${field('f-product', 'Product Type', multiSelect('f-product', 'Product type', 'Select one or more products', [
              ['Garments', GARMENT_PRODUCTS.map((p) => [strip(p), p])],
              ['Home textiles', HOME_PRODUCTS.map((p) => [strip(p), p])],
              ['Other', [['Other (see requirements)', 'Other (please describe in requirements)']]],
            ]), { req: true, error: 'Please choose at least one product type.' })}
            ${field('f-ref', 'Style / Order Reference', '<input id="f-ref" name="Style / order reference" type="text">')}
            ${field('f-qty', 'Order Quantity', '<input id="f-qty" name="Order quantity" type="text" inputmode="numeric">')}
            ${field('f-date', 'Preferred Inspection Date', '<input id="f-date" name="Preferred inspection date" type="date">')}
            ${field('f-duration', 'Expected Inspection Duration (if known)', '<input id="f-duration" name="Expected inspection duration" type="text" placeholder="e.g. 1 man-day">', { full: true })}
            ${field('f-message', 'Requirements / Instructions', '<textarea id="f-message" name="Requirements / instructions"></textarea>', { full: true })}
            <div class="field field--full att" data-uploader>
              <span class="att-label" id="att-label">File Attachments <span class="opt">(optional)</span></span>
              <div class="att-tabs" role="tablist" aria-labelledby="att-label">
                <button type="button" class="att-tab is-on" data-att="file" role="tab" aria-selected="true" aria-controls="att-file" id="att-tab-file">${icon('upload')}Upload files <span class="att-cap">10 MB</span></button>
                <button type="button" class="att-tab" data-att="link" role="tab" aria-selected="false" aria-controls="att-link" id="att-tab-link">${icon('link')}Share a link</button>
              </div>

              <div class="att-pane is-on" id="att-file" data-att-pane="file" role="tabpanel" aria-labelledby="att-tab-file">
                <p class="att-info">${icon('info')}<span><b>Up to 5 files, 10 MB in total.</b> PDF, Word, Excel, image or ZIP. For anything larger, use <b>Share a link</b>.</span></p>
                <label class="att-drop" for="f-file" data-drop>
                  <span class="att-badge">${icon('upload')}</span>
                  <span class="att-copy">
                    <b data-drop-title>Drop your files here</b>
                    <em>or <u>browse from your device</u></em>
                  </span>
                  <span class="att-formats">PDF &middot; DOCX &middot; XLSX &middot; JPG &middot; PNG &middot; ZIP</span>
                </label>
                <input id="f-file" class="att-input" name="attachment" type="file" multiple accept=".pdf,.doc,.docx,.xls,.xlsx,.csv,.jpg,.jpeg,.png,.webp,.zip">
                <ul class="att-list" data-file-list hidden></ul>
                <div class="att-meter" data-file-meter hidden><span class="att-bar"><i></i></span><span data-file-meter-text></span></div>
                <p class="att-error" data-file-error role="alert" hidden></p>
                <button type="button" class="att-switch" data-att-switch hidden>Share a link instead ${arrow}</button>
                <p class="att-note">Files are attached to the enquiry email, for example a specification, tech pack or order sheet.</p>
              </div>

              <div class="att-pane" id="att-link" data-att-pane="link" role="tabpanel" aria-labelledby="att-tab-link">
                <div class="att-linkbox" dir="ltr">${icon('link')}<input id="f-link" name="File link" type="url" inputmode="url" placeholder="https://drive.google.com/..." autocomplete="off" aria-label="File link" aria-describedby="att-link-note"></div>
                <p class="att-error" data-link-error role="alert" hidden>Please enter a full link starting with https://</p>
                <p class="att-note" id="att-link-note">A Google Drive, Dropbox, OneDrive or WeTransfer link. Best for large files: please make sure anyone with the link can open it.</p>
              </div>
            </div>
            <div class="hp" aria-hidden="true">
              <label for="f-website">Leave this field empty</label>
              <input id="f-website" name="_honey" type="text" tabindex="-1" autocomplete="off">
            </div>
          </div>
          <div class="form-foot">
            <p>Sending an enquiry does not book an inspection. We review it and reply with a quotation. See our <a href="privacy-policy.html">Privacy Policy</a>.</p>
            <button class="btn btn--primary" type="submit">Send Enquiry ${arrow}</button>
          </div>
          <div class="form-status" role="status" aria-live="polite"></div>
        </form>
      </div>
    </div>
  </section>`,
});

/* ================= LEGAL ================= */
const legalPage = (file, h1, lead, parts) => page({
  file,
  noindex: true,
  title: `${h1} | MK Textile Service`,
  description: lead,
  body: `${pageHero({ trail: [[h1]], eyebrow: 'Legal', h1, lead })}
  <section class="section">
    <div class="container legal prose">
      ${parts.map(([h, html]) => `<section class="reveal"><h2>${h}</h2>${html}</section>`).join('\n      ')}
    </div>
  </section>`,
});

legalPage('privacy-policy.html', 'Privacy Policy', 'How MK Textile Service handles the information you send through this website.', [
  ['Information we collect', `<p>When you send an enquiry, we receive the details you enter in the form: your name, company name, email address, country, the service required, the factory or inspection city, and any product type, style or order reference, quantity, preferred date, expected duration, instructions, files and file links you provide.</p>`],
  ['How we use it', `<p>We use these details only to review your requirements, respond to your enquiry, send an acknowledgement with your enquiry reference and prepare a quotation. We do not ask for information we do not need for these purposes.</p>`],
  ['Who receives it', `<p>Enquiry details are received by MK Textile Service. Service providers that support the website, such as hosting and email, may process the data on our behalf. Enquiries and attached files are delivered to our inbox by email from our own website hosting, which also sends the acknowledgement to the email address you enter. If our hosting cannot be reached, the form uses the form service FormSubmit as a backup. This website loads its typeface from Google Fonts.</p>`],
  ['Cookies and analytics', `<p>This website does not currently use analytics or marketing cookies. If you choose a language other than English, the page is translated by Google Translate and a cookie remembers your choice. If optional cookies are introduced, a cookie preference banner will be shown first so that you can accept or reject them.</p>`],
  ['Retention and your requests', `<p>Enquiry records are kept only as long as needed to handle your enquiry and any resulting business relationship. You may ask us to correct or delete your details, where applicable.</p>`],
  ['Contact', `<p>For privacy questions or requests, email <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>`],
]);

legalPage('terms.html', 'Terms &amp; Conditions', 'Terms for using the MK Textile Service website and its enquiry form.', [
  ['Website information', `<p>The content of this website is provided for general information about our services. We aim to keep it accurate, but it may change without notice. Knowledge Centre guides are educational and are not a substitute for the full text of any standard or for buyer-specific criteria.</p>`],
  ['Enquiries and quotations', `<p>Sending an enquiry does not create a contract or a booking. An inspection is booked only after the client confirms a quotation. ${RATE_NOTE}</p>`],
  ['Inspection scope', `<p>Each inspection or assessment is carried out against the scope, specifications, sampling plan and acceptance criteria agreed with the client for that assignment.</p>`],
  ['Inspection disclaimer', `<p>This report represents the inspection findings observed at the time and location of inspection, based on the agreed scope, specifications and sampling requirements. The findings relate only to the items and conditions examined. An inspection based on sampling does not guarantee that every item in an inspected lot or shipment is free from defects. The report should be considered together with the agreed inspection criteria and any limitations recorded during the inspection.</p>`],
  ['Confidentiality', `<p>Client inspection and assessment reports are confidential. They are shared only with the client concerned, by email or through that client&rsquo;s account in the Client Portal, and are never published on this website.</p>`],
  ['Factory Assessment', `<p>A factory assessment is an independent assessment against an agreed scope. It is not a certification, and no formal certificate is issued.</p>`],
  ['Intellectual property', `<p>The content and design of this website belong to MK Textile Service and may not be reused without permission.</p>`],
  ['Contact', `<p>Questions about these terms can be sent to <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>`],
]);

/* ---------- enquiry sent (FormSubmit returns here after a file upload) ---------- */
page({
  file: 'thank-you.html',
  noindex: true,
  title: 'Enquiry Sent | MK Textile Service',
  description: 'Your enquiry has been sent to MK Textile Service.',
  body: `${pageHero({
    trail: [['Enquiry sent']],
    eyebrow: 'Thank you',
    h1: 'Your enquiry has been sent',
    lead: 'MK Textile Service has received your enquiry and will review it and reply with a quotation. This is not a booking confirmation. <span data-ref-line hidden>Your enquiry reference is <strong data-ref translate="no"></strong>.</span>',
    iconName: 'check',
    buttons: `<a class="btn btn--primary" href="index.html">Back to Home ${arrow}</a><a class="btn btn--outline" href="inspection-services.html">Inspection Services</a>`,
  })}`,
});

// Served by the server for any address that does not exist (ErrorDocument 404 on cPanel,
// 404.html by convention on Vercel). It can appear under any path, so it uses <base href="/">.
page({
  file: '404.html',
  noindex: true,
  title: 'Page Not Found | MK Textile Service',
  description: 'The page you were looking for could not be found.',
  body: `${pageHero({
    trail: [['Page not found']],
    eyebrow: 'Error 404',
    h1: 'Page not found',
    lead: 'The page you were looking for does not exist or may have moved. Use the links below to find inspection services, guides or our contact details.',
    iconName: 'search',
    buttons: `<a class="btn btn--primary" href="index.html">Back to Home ${arrow}</a><a class="btn btn--outline" href="inspection-services.html">Inspection Services</a><a class="btn btn--outline" href="knowledge-centre.html">Knowledge Centre</a><a class="btn btn--outline" href="contact.html">Contact Us</a>`,
  })}`,
});

/* ---------- robots, sitemap ---------- */
writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

const urls = built.map((f) => `  <url><loc>${SITE_URL}/${f === 'index.html' ? '' : f.replace(/\.html$/, '')}</loc></url>`).join('\n');
writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);

console.log(`Built ${built.length} indexed pages + 5 noindex pages (legal, thank-you, client login, 404).`);
