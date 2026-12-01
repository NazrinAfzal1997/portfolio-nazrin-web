/* =========================================================
   Undangan Hati · invitation card renderer + background music
   UHCard.mount(el, card, { mode: 'full' | 'preview' })
   UHCard.thumb(card) -> small cover HTML
   ========================================================= */
(function () {
  const D = window.UHData;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* Card wording follows the card's own language (chosen in the editor), not the visitor's toggle */
  const L = {
    bm: {
      kick: { wedding: 'Walimatul Urus', engagement: 'Majlis Pertunangan', aqiqah: 'Majlis Aqiqah', babyshower: 'Majlis Baby Shower', birthday: 'Majlis Hari Jadi',
        retirement: 'Majlis Persaraan', dinner: 'Makan Malam Tahunan', openhouse: 'Rumah Terbuka', doa: 'Majlis Doa Selamat' },
      intro: {
        wedding: 'Dengan penuh kesyukuran, kami sekeluarga menjemput anda ke majlis perkahwinan putera dan puteri kami',
        engagement: 'Dengan rendah hati, kami menjemput anda ke majlis pertunangan',
        aqiqah: 'Dengan rasa syukur atas kurniaan Ilahi, kami menjemput anda ke majlis aqiqah cahaya mata kami',
        babyshower: 'Jom raikan kehadiran si kecil bersama kami di majlis baby shower untuk',
        birthday: 'Jom raikan hari yang istimewa bersama',
        retirement: 'Setelah bertahun-tahun berbakti, kami menjemput anda meraikan persaraan',
        dinner: 'Dengan sukacitanya, anda dijemput ke',
        openhouse: 'Sempena musim perayaan, kami mengalu-alukan kedatangan anda ke rumah terbuka',
        doa: 'Dengan penuh rendah diri, kami menjemput anda ke majlis doa selamat anjuran'
      },
      hosts: 'Daripada', date: 'Tarikh', time: 'Masa', venue: 'Tempat', scroll: 'Tatal ke bawah',
      count: 'Menghitung hari', countSub: 'ke hari bahagia', d: 'Hari', h: 'Jam', m: 'Minit', s: 'Saat',
      map: 'Lokasi majlis', mapSub: 'Tekan untuk navigasi', cal: 'Simpan ke Kalendar',
      rsvp: 'Sahkan Kehadiran', rsvpSub: 'Mohon sahkan kehadiran anda', rsvpBy: 'Mohon sahkan sebelum {d}',
      name: 'Nama anda', namePh: 'cth. Nurul Huda', yes: 'Hadir', no: 'Tidak dapat hadir', pax: 'Bilangan tetamu (termasuk anda)',
      msg: 'Ucapan (pilihan)', msgPh: 'Tulis ucapan anda…', send: 'Hantar', needName: 'Sila isi nama anda.',
      thanksYes: 'Terima kasih, {n}! Kami tak sabar menyambut anda. 🤍', thanksNo: 'Terima kasih, {n}. Doa anda amat kami hargai. 🤍',
      gift: 'Salam Kaut', giftSub: 'Bagi yang ingin memberi, boleh salurkan ke akaun di bawah.', acc: 'No. akaun', holder: 'Nama pemegang',
      copy: 'Salin', copied: 'Disalin!', thanks: 'Terima kasih', thanksSub: 'Kehadiran dan doa anda amat kami hargai.',
      made: 'Dibuat dengan', previewOnly: 'Ini pratonton. RSVP berfungsi selepas kad diterbitkan.',
      am: 'pagi', noon: 'tengah hari', pm: 'petang', night: 'malam'
    },
    en: {
      kick: { wedding: 'Wedding Reception', engagement: 'Engagement Ceremony', aqiqah: 'Aqiqah Ceremony', babyshower: 'Baby Shower', birthday: 'Birthday Party',
        retirement: 'Retirement Celebration', dinner: 'Annual Dinner', openhouse: 'Open House', doa: 'Doa Selamat' },
      intro: {
        wedding: 'Together with our families, we joyfully invite you to celebrate the wedding of',
        engagement: 'We are delighted to invite you to the engagement of',
        aqiqah: 'With grateful hearts, we invite you to the aqiqah of our little one',
        babyshower: 'Join us in celebrating the little one on the way at the baby shower for',
        birthday: 'Come celebrate a special day with',
        retirement: 'After years of dedicated service, join us in celebrating the retirement of',
        dinner: 'You are cordially invited to',
        openhouse: 'In the spirit of the festive season, we warmly welcome you to the open house of',
        doa: 'We humbly invite you to a doa selamat gathering hosted by'
      },
      hosts: 'Hosted by', date: 'Date', time: 'Time', venue: 'Venue', scroll: 'Scroll down',
      count: 'Counting down', countSub: 'to the big day', d: 'Days', h: 'Hrs', m: 'Mins', s: 'Secs',
      map: 'Event location', mapSub: 'Tap to navigate', cal: 'Save to Calendar',
      rsvp: 'RSVP', rsvpSub: 'Please let us know if you can make it', rsvpBy: 'Kindly reply by {d}',
      name: 'Your name', namePh: 'e.g. Sarah Lim', yes: 'Attending', no: "Can't make it", pax: 'Number of guests (including you)',
      msg: 'Your wishes (optional)', msgPh: 'Write your wishes…', send: 'Send', needName: 'Please enter your name.',
      thanksYes: "Thank you, {n}! We can't wait to see you. 🤍", thanksNo: 'Thank you, {n}. Your kind wishes mean a lot. 🤍',
      gift: 'Money Gift', giftSub: 'For those who wish to give, you may transfer to the account below.', acc: 'Account no.', holder: 'Account holder',
      copy: 'Copy', copied: 'Copied!', thanks: 'Thank you', thanksSub: 'Your presence and prayers mean the world to us.',
      made: 'Made with', previewOnly: 'This is a preview. RSVP works after the card is published.',
      am: 'AM', noon: 'PM', pm: 'PM', night: 'PM'
    }
  };
  const lab = card => L[card.lang === 'en' ? 'en' : 'bm'];

  const defaultIntro = (event, lang) => L[lang === 'en' ? 'en' : 'bm'].intro[event] || '';
  const kicker = card => (card.title && card.title.trim()) || lab(card).kick[card.event] || '';

  function fmtDate(iso, lang, opts) {
    if (!iso) return '';
    const [y, m, d] = iso.split('-').map(Number);
    return new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'ms-MY', opts || { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(y, m - 1, d));
  }
  const shortDate = iso => { if (!iso) return ''; const [y, m, d] = iso.split('-'); return `${d} · ${m} · ${y}`; };
  function fmtTime(hm, card) {
    if (!hm) return '';
    const [h, m] = hm.split(':').map(Number), l = lab(card);
    const h12 = ((h + 11) % 12) + 1, mm = String(m).padStart(2, '0');
    if (card.lang === 'en') return `${h12}:${mm} ${h < 12 ? 'AM' : 'PM'}`;
    const part = h < 12 ? l.am : h < 14 ? l.noon : h < 19 ? l.pm : l.night;
    return `${h12}:${mm} ${part}`;
  }
  const namesHTML = (card, amp = true) => {
    const a = esc(card.names.a || ''), b = esc(card.names.b || '');
    return b ? `${a}${amp ? '<span class="amp">&amp;</span>' : ' &amp; '}${b}` : a;
  };
  const target = card => { if (!card.date) return null; const [y, m, d] = card.date.split('-').map(Number); const [hh, mi] = (card.timeStart || '00:00').split(':').map(Number); return new Date(y, m - 1, d, hh, mi); };
  const place = card => [card.venue, card.address].filter(Boolean).join(', ');
  /* fonts: look up the card's choice and load it from Google Fonts only when first used */
  const fontOf = card => D.FONTS.find(f => f.id === card.font) || D.FONTS[0];
  const textFontOf = card => D.TEXT_FONTS.find(f => f.id === card.textFont) || D.TEXT_FONTS[0];
  function loadFont(gf) {
    if (!gf) return;
    const id = 'gf-' + gf.replace(/[^a-z0-9]/gi, '');
    if (document.getElementById(id)) return;
    const l = document.createElement('link'); l.id = id; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=' + gf + '&display=swap';
    document.head.appendChild(l);
  }
  const pct = (v, k) => { const r = D.SIZES[k]; const n = +v || 100; return Math.min(r.max, Math.max(r.min, n)) / 100; };
  const style = card => {
    const P = D.PALETTES[card.palette] || D.PALETTES.rose, F = fontOf(card), T = textFontOf(card), sz = card.size || {};
    loadFont(F.gf); loadFont(T.gf);
    return `--uc-bg:${P.bg};--uc-fg:${P.fg};--uc-ac:${P.ac};--uc-soft:${P.soft};--uc-dot:${P.dot};` +
      `--uc-script:${F.css};--uc-nstyle:${F.italic ? 'italic' : 'normal'};--uc-nweight:${F.weight || 400};--uc-fs:${F.scale};` +
      `--uc-ns:${(F.scale * pct(sz.names, 'names')).toFixed(3)};--uc-sans:${T.css};--uc-ts:${(T.scale * pct(sz.text, 'text')).toFixed(3)}`;
  };
  const icon = id => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;

  function render(card, mode) {
    const l = lab(card), tpl = D.tpl(card.template), P = D.PALETTES[card.palette] || D.PALETTES.rose, f = card.features || {};
    const intro = (card.introCustom ? card.intro : defaultIntro(card.event, card.lang)) || '';
    const range = [fmtTime(card.timeStart, card), fmtTime(card.timeEnd, card)].filter(Boolean).join(' – ');
    const paxOpts = Array.from({ length: Math.max(1, +card.maxPax || 5) }, (_, i) => `<option>${i + 1}</option>`).join('');
    const q = encodeURIComponent(place(card));
    /* a pasted Google Maps link wins over the address search; re-checked here because share links can be edited by hand */
    const pin = card.mapUrl ? D.parseMapLink(card.mapUrl) : null;
    const gHref = pin && pin.url ? pin.url : `https://www.google.com/maps/search/?api=1&query=${q}`;
    const wHref = pin && pin.lat != null ? `https://waze.com/ul?ll=${pin.lat},${pin.lng}&navigate=yes` : `https://waze.com/ul?q=${q}&navigate=yes`;
    return `<div class="uc ${P.dark ? 'is-dark' : ''}" data-pattern="${esc(tpl.pattern)}" style="${style(card)}">
      <section class="uc-cover">
        ${card.photo ? `<div class="uc-photo"><img src="${esc(card.photo)}" alt=""></div>` : ''}
        <div class="uc-orn" aria-hidden="true">${esc(tpl.orn)}</div>
        <p class="uc-kicker">${esc(kicker(card))}</p>
        <h1 class="uc-names">${namesHTML(card)}</h1>
        <p class="uc-cover-date">${shortDate(card.date)}</p>
        <div class="uc-scroll">${l.scroll}</div>
      </section>

      <section class="uc-sec"><div class="uc-box">
        ${card.hosts ? `<p class="uc-hosts-l">${l.hosts}</p><p class="uc-hosts">${esc(card.hosts)}</p><div class="uc-divider">♡</div>` : ''}
        <p class="uc-text">${esc(intro)}</p>
        <p class="uc-names-sm">${namesHTML(card, false)}</p>
      </div></section>

      <section class="uc-sec"><div class="uc-box uc-when">
        <div class="uc-row"><span class="uc-ico">${icon('i-cal')}</span><div><small>${l.date}</small><b>${esc(fmtDate(card.date, card.lang))}</b></div></div>
        ${range ? `<div class="uc-row"><span class="uc-ico">${icon('i-clock')}</span><div><small>${l.time}</small><b>${esc(range)}</b></div></div>` : ''}
        <div class="uc-row"><span class="uc-ico">${icon('i-pin')}</span><div><small>${l.venue}</small><b>${esc(card.venue)}</b><span>${esc(card.address)}</span></div></div>
      </div></section>

      ${f.countdown && card.date ? `<section class="uc-sec"><p class="uc-h-script">${l.count}</p><p class="uc-sub">${l.countSub}</p>
        <div class="uc-count" data-count><div><b data-u="d">0</b><span>${l.d}</span></div><div><b data-u="h">0</b><span>${l.h}</span></div><div><b data-u="m">0</b><span>${l.m}</span></div><div><b data-u="s">0</b><span>${l.s}</span></div></div></section>` : ''}

      ${f.map || f.calendar ? `<section class="uc-sec"><div class="uc-box">
        <p class="uc-h">${l.map}</p><p class="uc-sub">${l.mapSub}</p>
        <div class="uc-btns">
          ${f.map ? `<a class="uc-btn" href="${esc(gHref)}" target="_blank" rel="noopener">${icon('i-pin')}Google Maps</a>
          <a class="uc-btn" href="${esc(wHref)}" target="_blank" rel="noopener">${icon('i-pin')}Waze</a>` : ''}
          ${f.calendar ? `<button type="button" class="uc-btn ghost full" data-ics>${icon('i-cal')}${l.cal}</button>` : ''}
        </div></div></section>` : ''}

      ${f.rsvp ? `<section class="uc-sec"><div class="uc-box" data-rsvp-box>
        <p class="uc-h-script">${l.rsvp}</p>
        <p class="uc-sub">${card.rsvpDeadline ? l.rsvpBy.replace('{d}', esc(fmtDate(card.rsvpDeadline, card.lang, { day: 'numeric', month: 'long', year: 'numeric' }))) : l.rsvpSub}</p>
        <form class="uc-form" data-rsvp novalidate>
          <div><label for="ucName-${mode}">${l.name}</label><input id="ucName-${mode}" name="name" maxlength="40" placeholder="${l.namePh}" autocomplete="name"></div>
          <div class="uc-attend" role="radiogroup">
            <label><input type="radio" name="attend" value="yes" checked><span>${l.yes}</span></label>
            <label><input type="radio" name="attend" value="no"><span>${l.no}</span></label>
          </div>
          <div data-pax><label for="ucPax-${mode}">${l.pax}</label><select id="ucPax-${mode}" name="pax">${paxOpts}</select></div>
          <div><label for="ucMsg-${mode}">${l.msg}</label><textarea id="ucMsg-${mode}" name="msg" maxlength="200" placeholder="${l.msgPh}"></textarea></div>
          <button class="uc-btn full" type="submit">${icon('i-heart')}${l.send}</button>
        </form></div></section>` : ''}

      ${f.gift && (card.gift?.acc || mode === 'preview') ? `<section class="uc-sec"><div class="uc-box">
        <p class="uc-h">${icon('i-gift').replace('<svg', '<svg style="width:18px;height:18px;display:inline-block;vertical-align:-3px;margin-right:6px;fill:currentColor"')}${l.gift}</p>
        <p class="uc-sub">${l.giftSub}</p>
        <div class="uc-acc"><div><small>${esc(card.gift?.bank || '')} · ${l.acc}</small><b>${esc(card.gift?.acc || '0000 0000 0000')}</b><small>${l.holder}: ${esc(card.gift?.holder || '—')}</small></div>
          <button type="button" class="uc-copy" data-copy="${esc((card.gift?.acc || '').replace(/\s/g, ''))}">${l.copy}</button></div>
      </div></section>` : ''}

      <footer class="uc-foot">
        <p class="uc-h-script">${l.thanks}</p>
        <p class="uc-sub">${l.thanksSub}</p>
        <a class="uc-made" href="${new URL('../', location.href).pathname}" ${mode === 'preview' ? 'tabindex="-1"' : ''}>${l.made} <b>Undangan Hati</b> ♡</a>
      </footer>
    </div>`;
  }

  function ics(card) {
    const pad = n => String(n).padStart(2, '0');
    const stamp = d => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
    const start = target(card) || new Date();
    let end = new Date(start.getTime() + 4 * 3600e3);
    if (card.timeEnd) { const [h, m] = card.timeEnd.split(':').map(Number); const e = new Date(start); e.setHours(h, m); if (e > start) end = e; }
    const clean = s => String(s || '').replace(/[\\,;]/g, m => '\\' + m).replace(/\n/g, '\\n');
    const names = [card.names.a, card.names.b].filter(Boolean).join(' & ');
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Undangan Hati//Mockup//EN', 'BEGIN:VEVENT',
      `UID:${card.id}@undanganhati`, `DTSTAMP:${stamp(new Date())}`, `DTSTART:${stamp(start)}`, `DTEND:${stamp(end)}`,
      `SUMMARY:${clean(kicker(card) + ' · ' + names)}`, `LOCATION:${clean(place(card))}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  }

  function mount(el, card, opts = {}) {
    const mode = opts.mode || 'full', l = lab(card);
    clearInterval(el._ucTimer);
    el.innerHTML = render(card, mode);
    const root = el.firstElementChild;

    const cd = root.querySelector('[data-count]');
    if (cd) {
      const tick = () => {
        let diff = Math.max(0, target(card) - new Date());
        const d = Math.floor(diff / 864e5); diff -= d * 864e5;
        const h = Math.floor(diff / 36e5); diff -= h * 36e5;
        const m = Math.floor(diff / 6e4); const s = Math.floor((diff - m * 6e4) / 1e3);
        cd.querySelector('[data-u="d"]').textContent = d;
        cd.querySelector('[data-u="h"]').textContent = String(h).padStart(2, '0');
        cd.querySelector('[data-u="m"]').textContent = String(m).padStart(2, '0');
        cd.querySelector('[data-u="s"]').textContent = String(s).padStart(2, '0');
      };
      tick(); el._ucTimer = setInterval(tick, 1000);
    }

    root.addEventListener('click', async e => {
      if (e.target.closest('[data-ics]')) {
        const blob = new Blob([ics(card)], { type: 'text/calendar' });
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = (card.slug || 'jemputan') + '.ics'; a.dataset.noLoader = '';
        document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      }
      const c = e.target.closest('[data-copy]');
      if (c) {
        try { await navigator.clipboard.writeText(c.dataset.copy); } catch (er) {}
        c.textContent = l.copied; setTimeout(() => { c.textContent = l.copy; }, 1500);
      }
      if (mode === 'preview' && e.target.closest('a.uc-btn, a.uc-made')) e.preventDefault();
    });

    const form = root.querySelector('[data-rsvp]');
    if (form) {
      const pax = form.querySelector('[data-pax]');
      form.addEventListener('change', () => { pax.hidden = form.attend.value === 'no'; });
      form.addEventListener('submit', e => {
        e.preventDefault();
        const name = form.name.value.trim();
        if (!name) { form.name.focus(); form.name.setCustomValidity(l.needName); form.name.reportValidity(); form.name.setCustomValidity(''); return; }
        if (mode === 'preview') { window.UH ? UH.toast(l.previewOnly) : alert(l.previewOnly); return; }
        const attend = form.attend.value;
        D.rsvps.add(card.id, { name, attend, pax: attend === 'yes' ? +form.pax.value : 0, msg: form.msg.value.trim() });
        const box = root.querySelector('[data-rsvp-box]');
        const msg = document.createElement('div'); msg.className = 'uc-thanks';
        msg.textContent = (attend === 'yes' ? l.thanksYes : l.thanksNo).replace('{n}', name);
        form.replaceWith(msg);
        box.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }
    return root;
  }

  function thumb(card) {
    const tpl = D.tpl(card.template), P = D.PALETTES[card.palette] || D.PALETTES.rose;
    return `<div class="uc-thumb" data-pattern="${esc(tpl.pattern)}" style="${style(card)}">
      ${card.photo ? `<img class="t-ph" src="${esc(card.photo)}" alt="">` : `<div class="t-orn" aria-hidden="true">${esc(tpl.orn)}</div>`}
      <div class="t-k">${esc(kicker(card))}</div>
      <div class="t-n">${namesHTML(card, false)}</div>
      <div class="t-l"></div>
      <div class="t-d">${shortDate(card.date)}</div>
    </div>`;
  }

  /* ---------- background music (generated in the browser, no audio files) ---------- */
  const TRACKS = {
    kotak: { wave: 'triangle', step: 0.3, vol: 0.06, notes: [72, 76, 79, 84, 79, 76, 69, 72, 76, 81, 76, 72, 65, 69, 72, 77, 72, 69, 67, 71, 74, 79, 74, 71] },
    piano: { wave: 'sine', step: 0.5, vol: 0.09, notes: [60, 67, 64, 67, 57, 64, 60, 64, 53, 60, 57, 60, 55, 62, 59, 62] }
  };
  const Music = {
    ctx: null, timer: null, track: null,
    get playing() { return !!this.timer; },
    play(id) {
      const tr = TRACKS[id]; if (!tr) return;
      this.stop();
      try { this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
      this.ctx.resume && this.ctx.resume();
      this.track = id;
      let i = 0;
      const playNote = () => {
        const ctx = this.ctx, t0 = ctx.currentTime, m = tr.notes[i++ % tr.notes.length];
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = tr.wave; o.frequency.value = 440 * Math.pow(2, (m - 69) / 12);
        g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(tr.vol, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0008, t0 + tr.step * 3);
        o.connect(g).connect(ctx.destination); o.start(t0); o.stop(t0 + tr.step * 3.2);
      };
      playNote(); this.timer = setInterval(playNote, tr.step * 1000);
    },
    stop() { clearInterval(this.timer); this.timer = null; this.track = null; }
  };

  window.UHCard = { mount, render, thumb, defaultIntro, kicker, fmtDate, fmtTime, labels: L, Music, ics, fontOf, textFontOf, loadFont };
})();
