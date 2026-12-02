/* =========================================================
   Undangan Hati · mock data layer
   Everything here is stored in the browser (localStorage).
   When the real backend arrives, replace UHData.cards / UHData.rsvps
   with API calls and keep the same function names.
   ========================================================= */
(function () {
  const EVENTS = ['wedding', 'engagement', 'aqiqah', 'babyshower', 'birthday', 'retirement', 'dinner', 'openhouse', 'doa'];

  /* colour sets for the card (bg gradient, text, accent, surface) */
  const PALETTES = {
    rose:     { bg: 'linear-gradient(170deg,#FFF9F5 0%,#FBDCE3 100%)', fg: '#7C1E3A', ac: '#C9973F', soft: 'rgba(255,255,255,.75)', dark: false, dot: '#E9A9B7' },
    sage:     { bg: 'linear-gradient(170deg,#F7FAF2 0%,#D5E2CA 100%)', fg: '#3E5A35', ac: '#B48A3C', soft: 'rgba(255,255,255,.72)', dark: false, dot: '#9CB78C' },
    maroon:   { bg: 'linear-gradient(170deg,#7C1E3A 0%,#4E1226 100%)', fg: '#F6EAD0', ac: '#D4A857', soft: 'rgba(255,255,255,.09)', dark: true,  dot: '#7C1E3A' },
    navy:     { bg: 'linear-gradient(170deg,#1F2A44 0%,#3A2A50 100%)', fg: '#F6EAD0', ac: '#D4A857', soft: 'rgba(255,255,255,.08)', dark: true,  dot: '#2A3556' },
    emerald:  { bg: 'linear-gradient(170deg,#1F4A3A 0%,#2F6B52 100%)', fg: '#F6EAD0', ac: '#D4A857', soft: 'rgba(255,255,255,.09)', dark: true,  dot: '#2B5E49' },
    sky:      { bg: 'linear-gradient(170deg,#EEF5FC 0%,#FBE3EA 100%)', fg: '#4A5F86', ac: '#C08AA0', soft: 'rgba(255,255,255,.75)', dark: false, dot: '#A9C2E3' },
    sunset:   { bg: 'linear-gradient(180deg,#FDF0DD 0%,#EFC3A8 100%)', fg: '#6B3B22', ac: '#A86F2E', soft: 'rgba(255,255,255,.65)', dark: false, dot: '#E3AE87' },
    lavender: { bg: 'linear-gradient(170deg,#F8F3FC 0%,#E3D5F2 100%)', fg: '#5B3F7A', ac: '#B48A3C', soft: 'rgba(255,255,255,.72)', dark: false, dot: '#C7B0E3' }
  };
  /* name/title fonts. scale evens out how big each font looks at the same size; gf = Google Fonts family (loaded on demand) */
  const FONTS = [
    { id: 'klasik',    css: "'Great Vibes', cursive",           gf: 'Great+Vibes',                        scale: 1 },
    { id: 'moden',     css: "'Playfair Display', serif",        gf: 'Playfair+Display:ital,wght@1,500',   scale: .8,  italic: true, weight: 500 },
    { id: 'santai',    css: "'Dancing Script', cursive",        gf: 'Dancing+Script:wght@500;600',        scale: .9 },
    { id: 'anggun',    css: "'Parisienne', cursive",            gf: 'Parisienne',                         scale: .85 },
    { id: 'lembut',    css: "'Allura', cursive",                gf: 'Allura',                             scale: 1 },
    { id: 'kaligrafi', css: "'Pinyon Script', cursive",         gf: 'Pinyon+Script',                      scale: .8 },
    { id: 'ceria',     css: "'Pacifico', cursive",              gf: 'Pacifico',                           scale: .68 },
    { id: 'mewah',     css: "'Cormorant Garamond', serif",      gf: 'Cormorant+Garamond:ital,wght@1,500', scale: .9,  italic: true, weight: 500 },
    { id: 'diraja',    css: "'Cinzel', serif",                  gf: 'Cinzel:wght@500',                    scale: .6,  weight: 500 },
    { id: 'ringkas',   css: "'Montserrat', sans-serif",         gf: 'Montserrat:wght@500',                scale: .6,  weight: 500 }
  ];
  /* body text fonts */
  const TEXT_FONTS = [
    { id: 'poppins',   css: "'Poppins', system-ui, sans-serif",      gf: 'Poppins:wght@400;600',              scale: 1 },
    { id: 'lora',      css: "'Lora', Georgia, serif",                gf: 'Lora:wght@400;600',                 scale: 1.02 },
    { id: 'nunito',    css: "'Nunito', system-ui, sans-serif",       gf: 'Nunito:wght@400;600',               scale: 1.04 },
    { id: 'cormorant', css: "'Cormorant Garamond', Georgia, serif",  gf: 'Cormorant+Garamond:wght@500;600',   scale: 1.14 }
  ];
  /* font size sliders (percent) */
  const SIZES = { names: { min: 70, max: 140, step: 5 }, text: { min: 85, max: 125, step: 5 } };

  /* templates = look (ornament, pattern) + default colour set and font */
  const TEMPLATES = [
    { id: 'mawar',    name: 'Mawar Klasik',    event: 'wedding',    palette: 'rose',     font: 'klasik', orn: '✿ ❀ ✿', pattern: 'frame',   tags: ['popular'], n1: 'Aisyah', n2: 'Danial' },
    { id: 'songket',  name: 'Songket Emas',    event: 'wedding',    palette: 'maroon',   font: 'klasik', orn: '✦ ✧ ✦', pattern: 'songket', tags: ['popular', 'premium'], n1: 'Farah', n2: 'Imran' },
    { id: 'lavender', name: 'Lavender Rindu',  event: 'wedding',    palette: 'lavender', font: 'moden',  orn: '❀ ✿ ❀', pattern: 'arch',    tags: ['new'], n1: 'Mei Ling', n2: 'Jason' },
    { id: 'cincin',   name: 'Cincin Rindu',    event: 'engagement', palette: 'rose',     font: 'santai', orn: '♡ ♡ ♡', pattern: 'dots',    tags: [], n1: 'Liyana', n2: 'Haikal' },
    { id: 'kenanga',  name: 'Kenanga Manis',   event: 'engagement', palette: 'sky',      font: 'klasik', orn: '✿ ♡ ✿', pattern: 'frame',   tags: ['new'], n1: 'Priya', n2: 'Arjun' },
    { id: 'bintang',  name: 'Bintang Kecil',   event: 'aqiqah',     palette: 'sage',     font: 'klasik', orn: '☾ ✧ ✧', pattern: 'dots',    tags: ['popular'], n1: 'Nur Nayla', n2: '' },
    { id: 'awan',     name: 'Awan Gebu',       event: 'babyshower', palette: 'sky',      font: 'santai', orn: '☁ ♡ ☁', pattern: 'dots',    tags: [], n1: 'Baby Adam', n2: '' },
    { id: 'belon',    name: 'Belon Ceria',     event: 'birthday',   palette: 'sunset',   font: 'santai', orn: '✺ ✺ ✺', pattern: 'dots',    tags: [], n1: 'Mei Ling', n2: '' },
    { id: 'senja',    name: 'Senja Bahagia',   event: 'retirement', palette: 'sunset',   font: 'moden',  orn: '☀ ✦ ☀', pattern: 'frame',   tags: [], n1: 'Encik Rahman', n2: '' },
    { id: 'gemilang', name: 'Malam Gemilang',  event: 'dinner',     palette: 'navy',     font: 'moden',  orn: '✧ ✦ ✧', pattern: 'arch',    tags: ['premium'], n1: 'Malam Anugerah 2027', n2: '' },
    { id: 'pelita',   name: 'Pelita Raya',     event: 'openhouse',  palette: 'emerald',  font: 'klasik', orn: '✺ ✦ ✺', pattern: 'songket', tags: ['premium'], n1: 'Keluarga Ismail', n2: '' },
    { id: 'kasih',    name: 'Kasih Doa',       event: 'doa',        palette: 'sage',     font: 'klasik', orn: '☾ ✧ ☾', pattern: 'frame',   tags: [], n1: 'Keluarga Ahmad', n2: '' }
  ];

  /* features that need the Premium (Istimewa) plan or above */
  const PREMIUM_FEATURES = ['rsvp', 'gift', 'music', 'photo'];

  /* SAMPLE prices for the mockup checkout. Replace with real prices. */
  const PLANS = [
    { id: 'asas',      price: 29,  days: 30,  premium: false },
    { id: 'istimewa',  price: 59,  days: 180, premium: true, popular: true },
    { id: 'eksklusif', price: 129, days: 365, premium: true }
  ];
  const PROMO = { code: 'HATI10', percent: 10 };

  const BANKS = ['Maybank2u', 'CIMB Clicks', 'Public Bank', 'RHB Now', 'Hong Leong Connect', 'AmOnline', 'Bank Islam', 'Bank Rakyat',
    'BSN', 'Affin Bank', 'Alliance Bank', 'Bank Muamalat', 'OCBC', 'HSBC', 'UOB', 'Standard Chartered', 'Agrobank'];
  const EWALLETS = ["Touch 'n Go eWallet", 'GrabPay', 'Boost', 'ShopeePay'];
  const GIFT_BANKS = ['Maybank', 'CIMB', 'Public Bank', 'RHB', 'Hong Leong', 'AmBank', 'Bank Islam', 'Bank Rakyat', 'BSN', 'Affin', 'Alliance', 'Muamalat', 'OCBC', 'UOB'];

  /* ---------- event manager (Urus Majlis): vendor categories + checklist suggestions ---------- */
  const VENDOR_CATS = [
    { id: 'venue',    e: '🏛️', bm: 'Dewan / Lokasi',       en: 'Venue' },
    { id: 'catering', e: '🍛', bm: 'Katering',             en: 'Catering' },
    { id: 'photo',    e: '📷', bm: 'Fotografi',            en: 'Photography' },
    { id: 'video',    e: '🎥', bm: 'Videografi',           en: 'Videography' },
    { id: 'bridal',   e: '💐', bm: 'Pelamin & Andaman',    en: 'Dais & Bridal' },
    { id: 'makeup',   e: '💄', bm: 'Mak Andam / Solekan',  en: 'Makeup Artist' },
    { id: 'attire',   e: '👗', bm: 'Busana',               en: 'Attire' },
    { id: 'deco',     e: '🎀', bm: 'Dekorasi',             en: 'Decoration' },
    { id: 'canopy',   e: '⛺', bm: 'Kanopi & Khemah',      en: 'Canopy & Tents' },
    { id: 'sound',    e: '🎤', bm: 'PA & Hiburan',         en: 'Sound & Entertainment' },
    { id: 'gifts',    e: '🎁', bm: 'Cenderahati',          en: 'Door Gifts' },
    { id: 'cake',     e: '🎂', bm: 'Kek & Pencuci Mulut',  en: 'Cake & Desserts' },
    { id: 'transport',e: '🚗', bm: 'Pengangkutan',         en: 'Transport' },
    { id: 'other',    e: '📌', bm: 'Lain-lain',            en: 'Others' }
  ];
  /* suggested to-dos per event type; w = when (months before the event, or 'week' = event week) */
  const T = (w, bm, en) => ({ w, bm, en });
  const CHECKLISTS = {
    wedding: [
      T('12', 'Tetapkan tarikh dan bajet', 'Set the date and budget'),
      T('12', 'Tempah dewan / lokasi', 'Book the venue'),
      T('12', 'Sediakan senarai tetamu awal', 'Draft the guest list'),
      T('12', 'Hadiri kursus pra-perkahwinan', 'Attend the pre-marriage course'),
      T('12', 'Hantar permohonan nikah ke pejabat agama', 'Submit the marriage application'),
      T('6', 'Tempah katering dan rasa menu', 'Book the caterer and do a food tasting'),
      T('6', 'Tempah jurugambar dan videografer', 'Book the photographer and videographer'),
      T('6', 'Tempah pelamin dan mak andam', 'Book the dais and makeup artist'),
      T('6', 'Pilih busana pengantin', 'Choose the wedding attire'),
      T('6', 'Tempah kanopi dan sistem PA', 'Book the canopy and sound system'),
      T('3', 'Hantar kad jemputan digital', 'Send the digital invitations'),
      T('3', 'Tempah cenderahati', 'Order the door gifts'),
      T('3', 'Cuba solekan (makeup trial)', 'Makeup trial'),
      T('3', 'Fitting busana', 'Attire fitting'),
      T('3', 'Ujian HIV dan lengkapkan dokumen nikah', 'HIV test and complete nikah documents'),
      T('1', 'Sahkan jumlah tetamu dengan katering', 'Confirm the headcount with the caterer'),
      T('1', 'Jelaskan baki bayaran vendor', 'Settle the vendor balances'),
      T('1', 'Susun atur tempat duduk', 'Plan the seating'),
      T('1', 'Ingatkan tetamu untuk RSVP', 'Remind guests to RSVP'),
      T('week', 'Sahkan masa dengan semua vendor', 'Confirm timings with every vendor'),
      T('week', 'Sediakan hantaran dan sampul', 'Prepare the hantaran and envelopes'),
      T('week', 'Rehat secukupnya 😊', 'Get enough rest 😊')
    ],
    aqiqah: [
      T('3', 'Tetapkan tarikh dan bajet', 'Set the date and budget'),
      T('3', 'Tempah kambing aqiqah', 'Book the aqiqah goat'),
      T('3', 'Sediakan senarai tetamu', 'Prepare the guest list'),
      T('1', 'Tempah katering', 'Book the caterer'),
      T('1', 'Jemput ustaz untuk doa dan cukur jambul', 'Invite an ustaz for the doa and cukur jambul'),
      T('1', 'Hantar kad jemputan digital', 'Send the digital invitations'),
      T('1', 'Tempah cenderahati', 'Order the door gifts'),
      T('week', 'Sahkan jumlah tetamu', 'Confirm the headcount'),
      T('week', 'Sediakan tempat dan kerusi', 'Set up the venue and seating'),
      T('week', 'Jelaskan baki bayaran vendor', 'Settle the vendor balances')
    ],
    _default: [
      T('3', 'Tetapkan tarikh dan bajet', 'Set the date and budget'),
      T('3', 'Tempah lokasi', 'Book the venue'),
      T('3', 'Sediakan senarai tetamu', 'Prepare the guest list'),
      T('1', 'Tempah katering', 'Book the caterer'),
      T('1', 'Hantar kad jemputan digital', 'Send the digital invitations'),
      T('1', 'Atur dekorasi', 'Arrange the decoration'),
      T('week', 'Sahkan jumlah tetamu', 'Confirm the headcount'),
      T('week', 'Jelaskan baki bayaran vendor', 'Settle the vendor balances'),
      T('week', 'Sahkan masa dengan semua vendor', 'Confirm timings with every vendor')
    ]
  };

  /* ---------- storage helpers ---------- */
  const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };

  const slugify = s => String(s || 'kad').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .replace(/&/g, ' dan ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'kad';
  const rid = () => Math.random().toString(36).slice(2, 8);

  function defaultDate() {
    const d = new Date(); d.setMonth(d.getMonth() + 4); d.setDate(12);
    return d.toISOString().slice(0, 10);
  }

  function newCard(templateId, over = {}) {
    const tpl = TEMPLATES.find(x => x.id === templateId) || TEMPLATES[0];
    const card = {
      id: 'c-' + rid() + rid(),
      template: tpl.id, event: tpl.event, lang: (localStorage.getItem('uh-lang') === 'en' ? 'en' : 'bm'),
      title: '', names: { a: tpl.n1, b: tpl.n2 }, hosts: '', intro: '', introCustom: false,
      date: defaultDate(), timeStart: '11:00', timeEnd: '16:00',
      venue: 'Dewan Seri Melati', address: 'Jalan Kenanga 3, Seksyen 7, 40000 Shah Alam, Selangor',
      palette: tpl.palette, font: tpl.font, textFont: 'poppins', size: { names: 100, text: 100 }, photo: null, music: 'none',
      features: { countdown: true, map: true, calendar: true, rsvp: true, gift: false },
      rsvpDeadline: '', maxPax: 5,
      gift: { bank: 'Maybank', acc: '', holder: '' },
      status: 'draft', plan: null, createdAt: Date.now(), updatedAt: Date.now()
    };
    Object.assign(card, over);
    card.slug = slugify([card.names.a, card.names.b].filter(Boolean).join(' '));
    return card;
  }

  const cards = {
    list() { return read('uh-cards', []).sort((a, b) => b.updatedAt - a.updatedAt); },
    get(id) { return read('uh-cards', []).find(c => c.id === id || c.slug === id) || null; },
    save(card) {
      const all = read('uh-cards', []);
      card.updatedAt = Date.now();
      card.slug = card.slug || slugify([card.names.a, card.names.b].filter(Boolean).join(' '));
      const i = all.findIndex(c => c.id === card.id);
      if (i >= 0) all[i] = card; else all.push(card);
      if (!write('uh-cards', all)) {            // most likely the photo is too big for browser storage
        const lite = { ...card, photo: null };
        if (i >= 0) all[i] = lite; else all[all.length - 1] = lite;
        write('uh-cards', all);
        return false;
      }
      return true;
    },
    remove(id) {
      write('uh-cards', read('uh-cards', []).filter(c => c.id !== id));
      const r = read('uh-rsvps', {}); delete r[id]; write('uh-rsvps', r);
      planner.remove(id);
    }
  };

  /* ---------- event manager data (per card / event) ----------
     plan = { budget, vendors: [{ id, cat, catLabel, name, contact, phone, email, links[], notes, total,
              phases: [{ id, label, amount, due 'YYYY-MM-DD', paid, paidOn, note, receipt(bool) }] }],
              tasks: [{ id, text, w, done }] }
     Receipt images live in their own key (uh-receipts) so the plan itself stays small. */
  const emptyPlan = () => ({ budget: 0, vendors: [], tasks: [], updatedAt: 0 });
  const planner = {
    get(cardId) { const p = read('uh-plans', {})[cardId]; return p ? { ...emptyPlan(), ...p } : emptyPlan(); },
    save(cardId, plan) {
      const all = read('uh-plans', {}); plan.updatedAt = Date.now(); all[cardId] = plan;
      return write('uh-plans', all);
    },
    remove(cardId) {
      const all = read('uh-plans', {}), p = all[cardId];
      if (p) (p.vendors || []).forEach(v => (v.phases || []).forEach(ph => receipts.del(ph.id)));
      delete all[cardId]; write('uh-plans', all);
    }
  };
  const receipts = {
    get(id) { return read('uh-receipts', {})[id] || null; },
    set(id, dataUrl) { const all = read('uh-receipts', {}); all[id] = dataUrl; return write('uh-receipts', all); },
    del(id) { const all = read('uh-receipts', {}); if (id in all) { delete all[id]; write('uh-receipts', all); } }
  };

  const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const daysBetween = (a, b) => Math.round((Date.parse(b + 'T00:00:00') - Date.parse(a + 'T00:00:00')) / 864e5);
  const SOON_DAYS = 14;
  /* paid | overdue | soon (due within 14 days) | later | open (no due date) */
  function phaseStatus(ph, now = today()) {
    if (ph.paid) return 'paid';
    if (!ph.due) return 'open';
    const d = daysBetween(now, ph.due);
    return d < 0 ? 'overdue' : d <= SOON_DAYS ? 'soon' : 'later';
  }
  const vendorPaid = v => (v.phases || []).reduce((s, ph) => s + (ph.paid ? +ph.amount || 0 : 0), 0);
  function planStats(plan, now = today()) {
    const vendors = plan.vendors || [], tasks = plan.tasks || [];
    const total = vendors.reduce((s, v) => s + (+v.total || 0), 0);
    const paid = vendors.reduce((s, v) => s + vendorPaid(v), 0);
    const due = [];
    vendors.forEach(v => (v.phases || []).forEach(ph => {
      const st = phaseStatus(ph, now);
      if (st === 'overdue' || st === 'soon') due.push({ vendor: v, phase: ph, status: st, days: daysBetween(now, ph.due) });
    }));
    due.sort((a, b) => a.phase.due.localeCompare(b.phase.due));
    return {
      budget: +plan.budget || 0, total, paid, balance: Math.max(0, total - paid),
      pct: total ? Math.round(paid / total * 100) : 0, vendors: vendors.length, due,
      overdue: due.filter(d => d.status === 'overdue').length,
      tasks: tasks.length, done: tasks.filter(t => t.done).length
    };
  }
  /* WhatsApp needs the number in international form (Malaysia: 01x → 601x) */
  function waNumber(phone) {
    let d = String(phone || '').replace(/\D/g, '');
    if (d.startsWith('0')) d = '6' + d;
    return d.length >= 9 ? d : '';
  }
  /* only http(s) links are kept; returns { url, kind } or null */
  function parseLink(text) {
    const raw = String(text || '').trim(); if (!raw) return null;
    let u; try { u = new URL(/^https?:\/\//i.test(raw) ? raw : 'https://' + raw.replace(/^\/+/, '')); } catch (e) { return null; }
    if (!/^https?:$/.test(u.protocol) || !u.hostname.includes('.')) return null;
    const h = u.hostname.toLowerCase().replace(/^(www|m)\./, '');
    const kind = /(^|\.)instagram\.com$/.test(h) ? 'instagram' : /(^|\.)tiktok\.com$/.test(h) ? 'tiktok' :
      /(^|\.)(facebook\.com|fb\.com|fb\.me)$/.test(h) ? 'facebook' : /(^|\.)(youtube\.com|youtu\.be)$/.test(h) ? 'youtube' :
      /(^|\.)threads\.(net|com)$/.test(h) ? 'threads' : /(^|\.)(x\.com|twitter\.com)$/.test(h) ? 'x' :
      /(^|\.)(wa\.me|whatsapp\.com)$/.test(h) ? 'whatsapp' : 'web';
    return { url: u.href, kind };
  }

  const rsvps = {
    list(cardId) { return (read('uh-rsvps', {})[cardId] || []).sort((a, b) => b.at - a.at); },
    add(cardId, entry) {
      const all = read('uh-rsvps', {});
      (all[cardId] = all[cardId] || []).push({ id: rid(), at: Date.now(), ...entry });
      write('uh-rsvps', all);
    }
  };

  /* share links carry the card (minus photo) so they open on other devices too */
  function encode(card) {
    const { photo, createdAt, updatedAt, ...rest } = card;
    const json = JSON.stringify(rest);
    return btoa(unescape(encodeURIComponent(json))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function decode(str) {
    try {
      const b64 = str.replace(/-/g, '+').replace(/_/g, '/');
      return JSON.parse(decodeURIComponent(escape(atob(b64))));
    } catch (e) { return null; }
  }

  /* Google Maps link pasted by the user (app "Share" text or browser address bar).
     Returns { url, lat, lng } for a real Google Maps link, 'invalid' for anything else, null when empty.
     Only https Google Maps hosts are accepted, so a shared card can never carry a harmful link. */
  function parseMapLink(text) {
    const raw = String(text || '').trim();
    if (!raw) return null;
    const m = raw.match(/https?:\/\/[^\s"'<>]+/i);            // the app often copies "Place name\nhttps://maps.app.goo.gl/…"
    let u;
    try { u = new URL(m ? m[0] : 'https://' + raw.replace(/^\/+/, '')); } catch (e) { return 'invalid'; }
    const host = u.hostname.toLowerCase().replace(/^www\./, '');
    const ok = host === 'maps.app.goo.gl' || host === 'g.page' || host === 'share.google' && u.pathname.length > 2 || host === 'g.co' && u.pathname.startsWith('/kgs') ||
      host === 'goo.gl' && u.pathname.startsWith('/maps') ||
      /^maps\.google\.[a-z.]{2,8}$/.test(host) ||
      /^google\.[a-z.]{2,8}$/.test(host) && u.pathname.startsWith('/maps');
    if (!ok) return 'invalid';
    u.protocol = 'https:';
    const href = u.href, dec = decodeURIComponent(href);
    let c = dec.match(/!3d(-?\d{1,2}\.\d+)!4d(-?\d{1,3}\.\d+)/) || dec.match(/@(-?\d{1,2}\.\d+),(-?\d{1,3}\.\d+)/) ||
      ((u.searchParams.get('q') || u.searchParams.get('query') || u.searchParams.get('ll') || u.searchParams.get('destination') || '').match(/^\s*(-?\d{1,2}\.\d+)\s*,\s*(-?\d{1,3}\.\d+)\s*$/));
    const out = { url: href };
    if (c) { const lat = +c[1], lng = +c[2]; if (Math.abs(lat) <= 90 && Math.abs(lng) <= 180) { out.lat = lat; out.lng = lng; } }
    return out;
  }

  /* demo content for the dashboard ("Load sample data") */
  function seedDemo() {
    const d1 = new Date(); d1.setMonth(d1.getMonth() + 3); d1.setDate(14);
    const d2 = new Date(); d2.setDate(d2.getDate() + 40);
    const wedding = newCard('mawar', {
      id: 'c-demo-wed', names: { a: 'Aisyah', b: 'Danial' }, hosts: 'Encik Ahmad bin Ali & Puan Siti binti Hassan',
      date: d1.toISOString().slice(0, 10), music: 'kotak', status: 'published', plan: 'istimewa',
      features: { countdown: true, map: true, calendar: true, rsvp: true, gift: true },
      gift: { bank: 'Maybank', acc: '1234 5678 9012', holder: 'Aisyah binti Ahmad' }, paidAt: Date.now() - 864e5 * 3
    });
    const aqiqah = newCard('bintang', {
      id: 'c-demo-aqi', names: { a: 'Nur Nayla', b: 'Nael' }, hosts: 'Keluarga Encik Hafiz',
      date: d2.toISOString().slice(0, 10), timeStart: '10:00', timeEnd: '14:00', venue: 'Kediaman Encik Hafiz',
      address: 'No. 12, Jalan Melur 2, Taman Melur, 43000 Kajang, Selangor', status: 'draft'
    });
    cards.save(aqiqah); cards.save(wedding);
    const names = ['Nurul Huda', 'Mohd Faiz', 'Tan Wei Ling', 'Siti Aminah', 'Rajesh Kumar', 'Farid & Keluarga', 'Lim Ah Kow', 'Kak Ros',
      'Hafizah', 'Syafiq', 'Dr. Kavitha', 'Pak Long Mat', 'Zarina', 'Chong Mei Yee'];
    const msgs = ['Tahniah! Semoga berbahagia hingga ke Jannah 🤍', '', 'Congratulations to both of you!', 'Insya-Allah kami sekeluarga datang.',
      'Selamat pengantin baru!', '', 'So happy for you two!', 'Maaf tak dapat hadir, doakan dari jauh 🤲', '', 'Barakallah!', '', '', 'Tahniah adik!', 'Wishing you a lifetime of love'];
    const all = read('uh-rsvps', {}); all['c-demo-wed'] = [];
    names.forEach((n, i) => all['c-demo-wed'].push({
      id: rid(), name: n, attend: i % 6 === 4 || i === 7 ? 'no' : 'yes', pax: i % 6 === 4 || i === 7 ? 0 : 1 + (i * 7) % 4,
      msg: msgs[i], at: Date.now() - (i + 1) * 3.6e6 * 7
    }));
    write('uh-rsvps', all);

    /* event manager sample: vendors with phased payments + checklist */
    const day = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
    const P = (label, amount, due, paid, note) => ({ id: 'p' + rid() + rid(), label, amount, due, paid: !!paid, paidOn: paid ? day(paid) : '', note: note || '', receipt: false });
    const V = (cat, name, contact, phone, links, total, phases, notes) => ({ id: 'v' + rid() + rid(), cat, catLabel: '', name, contact, phone, email: '', links, notes: notes || '', total, phases, createdAt: Date.now() });
    const wedPlan = {
      budget: 30000,
      vendors: [
        V('venue', 'Dewan Seri Melati', 'Puan Rohana', '0193456789', [], 5000,
          [P('Deposit', 1500, day(-60), -62), P('Baki', 3500, day(30))], 'Termasuk meja & kerusi untuk 500 orang. Masuk dewan jam 8 pagi.'),
        V('catering', 'Dapur Mak Teh Catering', 'Mak Teh', '0123456789', ['https://instagram.com/dapurmakteh'], 12000,
          [P('Deposit', 3000, day(-45), -46), P('Bayaran kedua', 5000, day(9)), P('Baki', 4000, day(80))], 'Nasi minyak + 4 lauk, 800 pax. Rasa menu dah buat.'),
        V('photo', 'Lensa Kasih Studio', 'Hakim', '0172233445', ['https://instagram.com/lensakasih', 'https://lensakasih.my'], 4500,
          [P('Deposit', 1500, day(-30), -30), P('Bayaran kedua', 1500, day(-5), -4), P('Baki', 1500, day(85))], 'Pakej penuh: nikah + sanding, 2 jurugambar.'),
        V('video', 'Cerita Kita Films', 'Amir', '0118899776', ['https://tiktok.com/@ceritakitafilms'], 3500,
          [P('Deposit', 1000, day(-3)), P('Baki', 2500, day(85))], 'Highlight 3 minit + video penuh.'),
        V('bridal', 'Seri Pelamin Andaman', 'Kak Zah', '0134567890', ['https://facebook.com/seripelamin'], 6000,
          [P('Deposit', 2000, day(-20), -20), P('Baki', 4000, day(60))])
      ],
      tasks: CHECKLISTS.wedding.map((x, i) => ({ id: 't' + rid() + rid(), text: x.bm, w: x.w, done: i < 9 && i !== 4 }))
    };
    const allPlans = read('uh-plans', {}); allPlans['c-demo-wed'] = wedPlan; write('uh-plans', allPlans);
  }

  window.UHData = {
    EVENTS, PALETTES, FONTS, TEXT_FONTS, SIZES, TEMPLATES, PREMIUM_FEATURES, PLANS, PROMO, BANKS, EWALLETS, GIFT_BANKS,
    tpl: id => TEMPLATES.find(x => x.id === id) || TEMPLATES[0],
    newCard, cards, rsvps, encode, decode, slugify, seedDemo, parseMapLink,
    VENDOR_CATS, CHECKLISTS, planner, receipts, phaseStatus, vendorPaid, planStats, waNumber, parseLink, today, daysBetween, rid,
    cat: id => VENDOR_CATS.find(c => c.id === id) || VENDOR_CATS[VENDOR_CATS.length - 1],
    usesPremium: card => PREMIUM_FEATURES.filter(f =>
      f === 'music' ? card.music && card.music !== 'none' : f === 'photo' ? !!card.photo : !!(card.features && card.features[f]))
  };
})();
