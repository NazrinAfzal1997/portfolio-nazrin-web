/* =========================================================
   Undangan Hati · shared app script
   Include right after <div class="page-loader" id="pageLoader"></div>
   at the top of <body>, then call UH.init({...}) at the end of the page.
   ========================================================= */
(function () {
  document.documentElement.classList.add('js');

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const safe = (st) => ({
    get(k) { try { return st().getItem(k); } catch (e) { return null; } },
    set(k, v) { try { st().setItem(k, v); return true; } catch (e) { return false; } },
    del(k) { try { st().removeItem(k); } catch (e) {} }
  });
  const store = safe(() => localStorage), session = safe(() => sessionStorage);
  const wait = ms => new Promise(r => setTimeout(r, reduceMotion ? Math.min(ms, 150) : ms));
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- page loader (filled immediately) ---------- */
  const loader = document.getElementById('pageLoader');
  if (loader) loader.innerHTML = `
    <div class="pl-inner">
      <div class="pl-env" aria-hidden="true"><svg viewBox="0 0 96 96">
        <path class="pl-heart" d="M48 52C33 40 28 25 38.5 22c4.7-1.3 8.2 1.8 9.5 5.2 1.3-3.4 4.8-6.5 9.5-5.2C68 25 63 40 48 52Z" fill="#9E2A4B"/>
        <rect x="10" y="38" width="76" height="50" rx="10" fill="#F7C6CE" stroke="#9E2A4B" stroke-width="3"/>
        <path d="M12 42 48 66 84 42" fill="none" stroke="#9E2A4B" stroke-width="3" stroke-linejoin="round"/></svg></div>
      <div class="pl-word">Undangan<em>Hati</em></div>
      <p class="pl-text" data-i18n="ui.loading"></p>
      <div class="pl-bar"></div>
    </div>`;
  const T0 = performance.now();

  /* ---------- shared icons ---------- */
  const SPRITE = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
    <symbol id="i-heart" viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.2 4.3 2.4.7-1.2 2.2-2.4 4.3-2.4 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z"/></symbol>
    <symbol id="i-check" viewBox="0 0 24 24"><path d="M9.5 16.2 5.3 12l-1.4 1.4 5.6 5.6L20.1 8.4 18.7 7z"/></symbol>
    <symbol id="i-left" viewBox="0 0 24 24"><path d="M15.4 5.4 14 4l-8 8 8 8 1.4-1.4L8.8 12z"/></symbol>
    <symbol id="i-right" viewBox="0 0 24 24"><path d="M8.6 5.4 10 4l8 8-8 8-1.4-1.4 6.6-6.6z"/></symbol>
    <symbol id="i-down" viewBox="0 0 24 24"><path d="M5.4 8.6 4 10l8 8 8-8-1.4-1.4L12 15.2z"/></symbol>
    <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M13.2 5.3 11.8 6.7l4.3 4.3H4v2h12.1l-4.3 4.3 1.4 1.4L20 12z"/></symbol>
    <symbol id="i-plus" viewBox="0 0 24 24"><path d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z"/></symbol>
    <symbol id="i-x" viewBox="0 0 24 24"><path d="m6.4 5 5.6 5.6L17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4-5.6-5.6L6.4 19 5 17.6l5.6-5.6L5 6.4z"/></symbol>
    <symbol id="i-search" viewBox="0 0 24 24"><path d="M10.5 3a7.5 7.5 0 0 1 5.9 12.1l4.8 4.8-1.4 1.4-4.8-4.8A7.5 7.5 0 1 1 10.5 3zm0 2a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11z"/></symbol>
    <symbol id="i-eye" viewBox="0 0 24 24"><path d="M12 5c6 0 10 7 10 7s-4 7-10 7S2 12 2 12s4-7 10-7zm0 2c-3.9 0-6.9 3.6-7.7 5 .8 1.4 3.8 5 7.7 5s6.9-3.6 7.7-5c-.8-1.4-3.8-5-7.7-5zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6z"/></symbol>
    <symbol id="i-edit" viewBox="0 0 24 24"><path d="M15.6 3.6a2 2 0 0 1 2.8 0l2 2a2 2 0 0 1 0 2.8L9 19.8 3 21l1.2-6zM14.2 7.8l-8.3 8.3-.5 2.5 2.5-.5 8.3-8.3z"/></symbol>
    <symbol id="i-share" viewBox="0 0 24 24"><path d="M18 2a3 3 0 1 1-2.2 5l-6.9 4a3 3 0 0 1 0 2l6.9 4a3 3 0 1 1-.9 1.8l-7-4a3 3 0 1 1 0-5.6l7-4A3 3 0 0 1 18 2z"/></symbol>
    <symbol id="i-trash" viewBox="0 0 24 24"><path d="M9 3h6l1 2h4v2H4V5h4zm-3 6h12l-1 12H7zm4 2v8h1.5v-8zm2.5 0v8H14v-8z"/></symbol>
    <symbol id="i-copy" viewBox="0 0 24 24"><path d="M8 3h11a2 2 0 0 1 2 2v11h-2V5H8zM5 7h10a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zm0 2v11h10V9z"/></symbol>
    <symbol id="i-download" viewBox="0 0 24 24"><path d="M11 3h2v9.2l3.3-3.3 1.4 1.4L12 16l-5.7-5.7 1.4-1.4 3.3 3.3zM4 18h16v2H4z"/></symbol>
    <symbol id="i-grid" viewBox="0 0 24 24"><path d="M4 4h7v7H4zm2 2v3h3V6zm7-2h7v7h-7zm2 2v3h3V6zM4 13h7v7H4zm2 2v3h3v-3zm7-2h7v7h-7zm2 2v3h3v-3z"/></symbol>
    <symbol id="i-logout" viewBox="0 0 24 24"><path d="M10 3h9a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-9v-2h9V5h-9zm-1.6 4.6L9.8 9l-2 2H15v2H7.8l2 2-1.4 1.4L4 12z"/></symbol>
    <symbol id="i-wa" viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"/><path d="M8.4 7.3c.3-.6.6-.6 1-.6h.6c.2 0 .4.1.5.4l.8 1.9c.1.3 0 .5-.1.7l-.6.7c-.1.2-.2.4 0 .6.6 1 1.6 2 2.6 2.6.2.1.4.1.6 0l.7-.7c.2-.2.4-.2.7-.1l1.9.8c.3.1.4.3.4.5v.6c0 .4 0 .7-.6 1-1 .6-2.4.6-4.2-.4-1.6-.9-3-2.3-3.9-3.9-1-1.8-1-3.2-.4-4.1z"/></symbol>
    <symbol id="i-fb" viewBox="0 0 24 24"><path d="M14 8.5V6.8c0-.8.5-1 1-1h2.5V2.1L14.3 2C10.9 2 10 4.4 10 6.4v2.1H7.5v3.8H10V22h4v-9.7h3l.5-3.8H14z"/></symbol>
    <symbol id="i-tg" viewBox="0 0 24 24"><path d="M21.5 3.6 2.9 10.8c-1.3.5-1.3 1.2-.2 1.5l4.8 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.5l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.4-1.5zM8.7 13.4l9.7-6.1c.5-.3.9-.1.5.2l-8 7.3-.3 3.4z"/></symbol>
    <symbol id="i-mail" viewBox="0 0 24 24"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1 2.4V17h16V7.4l-8 5.3-8-5.3zM5.2 7 12 11.5 18.8 7H5.2z"/></symbol>
    <symbol id="i-music" viewBox="0 0 24 24"><path d="M20 3v12.5a3.5 3.5 0 1 1-2-3.2V7.3l-9 2v8.2a3.5 3.5 0 1 1-2-3.2V5.4z"/></symbol>
    <symbol id="i-pause" viewBox="0 0 24 24"><path d="M7 5h3v14H7zm7 0h3v14h-3z"/></symbol>
    <symbol id="i-play" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></symbol>
    <symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7zm0 4.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z"/></symbol>
    <symbol id="i-cal" viewBox="0 0 24 24"><path d="M7 2h2v2h6V2h2v2h2a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2zM5 9v10h14V9zm2 2h4v4H7z"/></symbol>
    <symbol id="i-clock" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm0 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16zm1 3v4.6l3.3 2-1 1.7L11 12.7V7z"/></symbol>
    <symbol id="i-gift" viewBox="0 0 24 24"><path d="M9 3c1.3 0 2.4.8 3 1.8C12.6 3.8 13.7 3 15 3a3 3 0 0 1 2.8 4H21v5h-1v9H4v-9H3V7h3.2A3 3 0 0 1 9 3zm2 6H5v1h6zm2 0v1h6V9zm-2 3H6v7h5zm2 0v7h5v-7zM9 5a1 1 0 0 0 0 2h2a2 2 0 0 0-2-2zm6 0a2 2 0 0 0-2 2h2a1 1 0 0 0 0-2z"/></symbol>
    <symbol id="i-users" viewBox="0 0 24 24"><path d="M9 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm7.5-1.5a3.5 3.5 0 0 1 0 7v-2a1.5 1.5 0 0 0 0-3zM9 13c4 0 7 2 7 5v2H2v-2c0-3 3-5 7-5zm0 2c-2.7 0-4.7 1.2-5 3h10c-.3-1.8-2.3-3-5-3zm8.6-1.6c2.5.5 4.4 2 4.4 4.6v2h-4v-2h2c-.1-1.3-1.2-2.2-2.9-2.6z"/></symbol>
    <symbol id="i-image" viewBox="0 0 24 24"><path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm0 2v9.6l4-4 4.5 4.5 2.5-2.5 5 5V6zm11 1.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4z"/></symbol>
    <symbol id="i-lock" viewBox="0 0 24 24"><path d="M12 2a5 5 0 0 1 5 5v3h1a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h1V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v3h6V7a3 3 0 0 0-3-3z"/></symbol>
  </svg>`;
  const addSprite = () => { if (!document.getElementById('i-heart')) document.body.insertAdjacentHTML('afterbegin', SPRITE); };
  if (document.body) addSprite(); else document.addEventListener('DOMContentLoaded', addSprite);

  /* ---------- translations shared by all app pages ---------- */
  const COMMON = {
    bm: {
      'ui.loading': 'Menyediakan jemputan dari hati…', 'ui.wait': 'Sebentar ya…',
      'ui.close': 'Tutup', 'ui.cancel': 'Batal', 'ui.save': 'Simpan', 'ui.copy': 'Salin', 'ui.copied': 'Disalin!',
      'ui.delete': 'Padam', 'ui.back': 'Kembali', 'ui.home': 'Laman utama',
      'ui.reset': 'Ulang demo', 'ui.resetTip': 'Kosongkan bahasa, log masuk & promo, kemudian mula semula seperti pelawat baharu',
      'nav.templates': 'Templat', 'nav.dashboard': 'Papan Pemuka', 'nav.create': 'Cipta Kad',
      'nav.login': 'Log Masuk', 'nav.logout': 'Log keluar', 'nav.hi': 'Hai, {name} 👋',
      'ev.wedding': 'Perkahwinan', 'ev.engagement': 'Pertunangan', 'ev.aqiqah': 'Aqiqah', 'ev.babyshower': 'Baby Shower',
      'ev.birthday': 'Hari Jadi', 'ev.retirement': 'Persaraan', 'ev.dinner': 'Makan Malam Tahunan',
      'ev.openhouse': 'Rumah Terbuka', 'ev.doa': 'Doa Selamat & Tahlil',
      'pal.rose': 'Mawar', 'pal.sage': 'Sage', 'pal.maroon': 'Marun Emas', 'pal.navy': 'Biru Malam', 'pal.emerald': 'Zamrud',
      'pal.sky': 'Langit', 'pal.sunset': 'Senja', 'pal.lavender': 'Lavender',
      'font.klasik': 'Klasik', 'font.moden': 'Moden', 'font.santai': 'Santai', 'font.anggun': 'Anggun', 'font.lembut': 'Lembut',
      'font.kaligrafi': 'Kaligrafi', 'font.ceria': 'Ceria', 'font.mewah': 'Mewah', 'font.diraja': 'Diraja', 'font.ringkas': 'Ringkas',
      'tfont.poppins': 'Moden', 'tfont.lora': 'Klasik', 'tfont.nunito': 'Mesra', 'tfont.cormorant': 'Anggun',
      'plan.asas': 'Asas', 'plan.istimewa': 'Istimewa', 'plan.eksklusif': 'Eksklusif',
      'st.draft': 'Draf', 'st.published': 'Diterbitkan'
    },
    en: {
      'ui.loading': 'Preparing invitations from the heart…', 'ui.wait': 'Just a moment…',
      'ui.close': 'Close', 'ui.cancel': 'Cancel', 'ui.save': 'Save', 'ui.copy': 'Copy', 'ui.copied': 'Copied!',
      'ui.delete': 'Delete', 'ui.back': 'Back', 'ui.home': 'Home',
      'ui.reset': 'Reset demo', 'ui.resetTip': 'Clear language, login & promo, then start again as a new visitor',
      'nav.templates': 'Templates', 'nav.dashboard': 'Dashboard', 'nav.create': 'Create Card',
      'nav.login': 'Log In', 'nav.logout': 'Log out', 'nav.hi': 'Hi, {name} 👋',
      'ev.wedding': 'Wedding', 'ev.engagement': 'Engagement', 'ev.aqiqah': 'Aqiqah', 'ev.babyshower': 'Baby Shower',
      'ev.birthday': 'Birthday', 'ev.retirement': 'Retirement', 'ev.dinner': 'Annual Dinner',
      'ev.openhouse': 'Open House', 'ev.doa': 'Doa Selamat & Tahlil',
      'pal.rose': 'Rose', 'pal.sage': 'Sage', 'pal.maroon': 'Maroon Gold', 'pal.navy': 'Midnight', 'pal.emerald': 'Emerald',
      'pal.sky': 'Sky', 'pal.sunset': 'Sunset', 'pal.lavender': 'Lavender',
      'font.klasik': 'Classic', 'font.moden': 'Modern', 'font.santai': 'Playful', 'font.anggun': 'Elegant', 'font.lembut': 'Soft',
      'font.kaligrafi': 'Calligraphy', 'font.ceria': 'Cheerful', 'font.mewah': 'Luxe', 'font.diraja': 'Regal', 'font.ringkas': 'Minimal',
      'tfont.poppins': 'Modern', 'tfont.lora': 'Classic', 'tfont.nunito': 'Friendly', 'tfont.cormorant': 'Elegant',
      'plan.asas': 'Basic', 'plan.istimewa': 'Premium', 'plan.eksklusif': 'Exclusive',
      'st.draft': 'Draft', 'st.published': 'Published'
    }
  };
  let dict = { bm: { ...COMMON.bm }, en: { ...COMMON.en } };
  let lang = store.get('uh-lang') === 'en' ? 'en' : 'bm';
  let titleKey = null;
  const langListeners = [];

  function t(key, vars) {
    let s = dict[lang][key] ?? dict.bm[key] ?? key;
    if (vars) for (const k in vars) s = s.split('{' + k + '}').join(vars[k]);
    return s;
  }
  function apply(root = document) {
    document.documentElement.lang = lang === 'bm' ? 'ms' : 'en';
    $$('[data-i18n]', root).forEach(el => { el.innerHTML = t(el.dataset.i18n); });
    $$('[data-i18n-ph]', root).forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
    $$('[data-i18n-aria]', root).forEach(el => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
    $$('[data-i18n-title]', root).forEach(el => { el.title = t(el.dataset.i18nTitle); });
    $$('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    if (titleKey) document.title = t(titleKey);
  }
  let langBusy = false;
  async function setLang(next) {
    if (langBusy || next === lang) return;
    langBusy = true; lang = next; store.set('uh-lang', lang);
    $$('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    $$('.lang').forEach(l => l.classList.add('busy'));
    document.body.classList.add('lang-loading');
    await wait(650);
    apply();
    langListeners.forEach(fn => fn(lang));
    document.body.classList.remove('lang-loading');
    $$('.lang').forEach(l => l.classList.remove('busy'));
    langBusy = false;
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('.lang button[data-lang]');
    if (b) setLang(b.dataset.lang);
  });

  /* ---------- mock auth ---------- */
  const auth = {
    get() {
      for (const s of [store, session]) { try { const a = JSON.parse(s.get('uh-auth')); if (a) return a; } catch (e) {} }
      return null;
    },
    set(a, remember = true) { (remember ? store : session).set('uh-auth', JSON.stringify(a)); },
    clear() { store.del('uh-auth'); session.del('uh-auth'); }
  };
  const initials = name => String(name || '?').trim().split(/\s+/).map(w => w[0] || '').join('').slice(0, 2).toUpperCase();

  /* ---------- small UI helpers ---------- */
  function showLocal(el, msg) {
    const ov = document.createElement('div');
    ov.className = 'local-loader'; ov.setAttribute('role', 'status');
    ov.innerHTML = '<svg class="ll-heart" aria-hidden="true"><use href="#i-heart"/></svg><div class="ll-dots" aria-hidden="true"><i></i><i></i><i></i></div>';
    const p = document.createElement('p'); p.textContent = msg || t('ui.wait'); ov.appendChild(p);
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    el.appendChild(ov);
    return () => { ov.classList.add('out'); setTimeout(() => ov.remove(), 250); };
  }
  function toast(msg, ms = 2400) {
    let box = $('.toasts');
    if (!box) { box = document.createElement('div'); box.className = 'toasts'; box.setAttribute('aria-live', 'polite'); document.body.appendChild(box); }
    const el = document.createElement('div'); el.className = 'toast'; el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 300); }, ms);
  }
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); }
    catch (e) {
      const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (er) {} ta.remove();
    }
    toast(t('ui.copied'));
  }
  /* simple confirm modal -> Promise<boolean> */
  function confirmBox({ title, text, ok, danger }) {
    return new Promise(resolve => {
      const m = document.createElement('div');
      m.className = 'uh-modal';
      m.innerHTML = `<div class="uh-modal-bg"></div><div class="uh-modal-card" role="dialog" aria-modal="true" aria-labelledby="cbT">
        <h3 id="cbT"></h3><p class="muted" style="margin-top:8px"></p>
        <div class="actions"><button class="btn btn-ghost" data-r="0"></button><button class="btn ${danger ? 'btn-danger' : 'btn-primary'}" data-r="1"></button></div></div>`;
      $('h3', m).textContent = title; $('p', m).textContent = text || '';
      $('[data-r="0"]', m).textContent = t('ui.cancel'); $('[data-r="1"]', m).textContent = ok || 'OK';
      document.body.appendChild(m); document.body.classList.add('modal-open');
      const done = v => { m.remove(); document.body.classList.remove('modal-open'); document.removeEventListener('keydown', onKey); resolve(v); };
      const onKey = e => { if (e.key === 'Escape') done(false); };
      document.addEventListener('keydown', onKey);
      m.addEventListener('click', e => { const b = e.target.closest('[data-r]'); if (b) done(b.dataset.r === '1'); else if (e.target.classList.contains('uh-modal-bg')) done(false); });
      setTimeout(() => $('[data-r="1"]', m).focus(), 30);
    });
  }

  /* ---------- page navigation with loader ---------- */
  const hideLoader = () => loader && loader.classList.add('done');
  const showLoader = () => loader && loader.classList.remove('done');
  function go(url) { showLoader(); setTimeout(() => { location.href = url; }, reduceMotion ? 0 : 420); }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target === '_blank' || a.hasAttribute('download') || a.dataset.noLoader !== undefined) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;
    if (url.pathname === location.pathname && url.search === location.search) return;
    e.preventDefault(); go(url.href);
  });
  window.addEventListener('pageshow', e => { if (e.persisted) hideLoader(); });

  /* root of the system (pages live one folder below it) */
  const ROOT = new URL('../', location.href).pathname;
  const path = p => ROOT + p;

  /* ---------- app bar ---------- */
  function renderAppbar(active) {
    const host = $('#appbar'); if (!host) return;
    const a = auth.get();
    host.className = 'appbar';
    host.innerHTML = `<div class="appbar-in">
      <a class="logo" href="${path('')}" aria-label="Undangan Hati">
        <svg viewBox="0 0 40 40" aria-hidden="true"><rect x="3" y="12" width="34" height="23" rx="5" fill="#F7C6CE" stroke="#9E2A4B" stroke-width="2"/><path d="M4.5 14 20 25 35.5 14" fill="none" stroke="#9E2A4B" stroke-width="2" stroke-linejoin="round"/><path d="M20 19C13.5 14 11.5 7.5 16 6.2c2-.5 3.5.8 4 2.2.5-1.4 2-2.7 4-2.2 4.5 1.3 2.5 7.8-4 12.8Z" fill="#9E2A4B"/></svg>
        <span class="logo-word">Undangan<em>Hati</em></span></a>
      <nav class="ab-links">
        <a href="${path('templates/')}" class="${active === 'templates' ? 'is-active' : ''}" data-i18n="nav.templates"></a>
        ${a ? `<a href="${path('dashboard/')}" class="${active === 'dashboard' ? 'is-active' : ''}" data-i18n="nav.dashboard"></a>` : ''}
      </nav>
      <div class="ab-right">
        <div class="lang" role="group" aria-label="Bahasa / Language"><button type="button" data-lang="bm">BM</button><button type="button" data-lang="en">EN</button></div>
        <a class="btn btn-primary btn-sm ab-create" href="${path('editor/')}"><svg class="icon"><use href="#i-plus"/></svg><span data-i18n="nav.create"></span></a>
        ${a ? `<div class="user">
            <button class="user-chip" type="button" aria-haspopup="true" aria-expanded="false"><span class="user-av">${esc(initials(a.name))}</span><span class="user-name">${esc(a.name)}</span><svg class="icon"><use href="#i-down"/></svg></button>
            <div class="user-menu" hidden>
              <p class="user-hi"></p>
              <a href="${path('dashboard/')}"><svg class="icon"><use href="#i-grid"/></svg><span data-i18n="nav.dashboard"></span></a>
              <a href="${path('templates/')}"><svg class="icon"><use href="#i-heart"/></svg><span data-i18n="nav.templates"></span></a>
              <a href="${path('editor/')}"><svg class="icon"><use href="#i-plus"/></svg><span data-i18n="nav.create"></span></a>
              <button type="button" data-logout><svg class="icon"><use href="#i-logout"/></svg><span data-i18n="nav.logout"></span></button>
            </div></div>`
          : `<a class="ab-login" href="${path('account/')}" data-i18n="nav.login"></a>`}
      </div></div>`;
    const chip = $('.user-chip', host);
    if (chip) {
      const menu = $('.user-menu', host);
      const close = () => { menu.hidden = true; chip.setAttribute('aria-expanded', 'false'); };
      chip.addEventListener('click', e => { e.stopPropagation(); const open = menu.hidden; menu.hidden = !open; chip.setAttribute('aria-expanded', String(open)); });
      document.addEventListener('click', e => { if (!e.target.closest('.user')) close(); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
      $('[data-logout]', host).addEventListener('click', () => { auth.clear(); go(path('')); });
    }
    langListeners.push(() => { const hi = $('.user-hi', host); if (hi && a) hi.textContent = t('nav.hi', { name: a.name }); });
    const hi = $('.user-hi', host); if (hi && a) hi.textContent = t('nav.hi', { name: a.name });
  }

  /* ---------- demo reset (mockup only) ---------- */
  function addDemoReset() {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'demo-reset';
    b.dataset.i18nTitle = 'ui.resetTip';
    b.innerHTML = '<span aria-hidden="true">↺</span> <span data-i18n="ui.reset"></span>';
    b.addEventListener('click', () => {
      ['uh-lang', 'uh-auth'].forEach(k => store.del(k));
      ['uh-auth', 'uh-promo-seen', 'uh-new-user'].forEach(k => session.del(k));
      go(path(''));
    });
    document.body.appendChild(b);
  }

  /* ---------- init ---------- */
  function init(opts = {}) {
    if (opts.i18n) for (const l of ['bm', 'en']) Object.assign(dict[l], opts.i18n[l] || {});
    titleKey = opts.title || null;
    if (opts.requireAuth && !auth.get()) {
      const next = location.pathname + location.search + location.hash;
      location.replace(path('account/') + '?next=' + encodeURIComponent(next));
      return false;
    }
    if (opts.appbar !== false) renderAppbar(opts.active);
    if (opts.demoReset !== false) addDemoReset();
    if (opts.onLang) langListeners.push(opts.onLang);
    apply();
    let started = false;
    const finish = () => {
      if (started) return; started = true;
      const left = Math.max(0, (opts.minLoader ?? 700) - (performance.now() - T0));
      setTimeout(() => { hideLoader(); opts.onReady && opts.onReady(); }, reduceMotion ? 0 : left);
    };
    if (document.readyState === 'complete') finish(); else window.addEventListener('load', finish);
    setTimeout(finish, 4000);
    return true;
  }

  window.UH = {
    $, $$, esc, wait, store, session, reduceMotion, t, apply, setLang, get lang() { return lang; },
    auth, initials, showLocal, toast, copyText, confirmBox, go, path, init,
    onLang: fn => langListeners.push(fn)
  };
})();
