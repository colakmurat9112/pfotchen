/* ==========================================================
   Pfötchen – tägliche Ausgaben, Belege & Budget
   100 % lokal: localStorage (Daten) + IndexedDB (Fotos)
   ========================================================== */
'use strict';
(() => {

  /* ---------------- Konstanten ---------------- */
  const KEY = 'pfoetchen.v1';
  const PALETTE = ['#F6B88F', '#FDD5B8', '#F7C6D0', '#F2C4E6', '#D9C7F0', '#BFD7F2', '#A8DCD5', '#BFE3C0', '#C9D6A3', '#F9E3A3', '#E8C4A8', '#E0D6CE'];
  const ICONS = window.ICONS || {};
  const ICON_GROUPS = window.ICON_GROUPS || [];
  const OPS = '+−×÷';

  /* ---------------- Texte DE / TR ---------------- */
  const I18N = {
    de: {
      tab_wheel: 'Rad', tab_receipts: 'Belege', tab_budget: 'Budget & Analyse',
      free_budget: 'Frei-Budget', left: 'übrig', spent: 'ausgegeben', over: 'über Budget',
      of: 'von {x}', receipts_n: '{n} Belege', receipt_1: '1 Beleg', no_budget: 'Budget festlegen', no_budget_s: 'Tippe hier, um dein Frei-Budget einzutragen',
      add_cat: '+ Kategorie', edit: 'Bearbeiten', manage: 'Kategorien verwalten',
      cat_super: 'Supermarkt', cat_togo: 'Food/Drink to go', cat_tank: 'Tankstelle', cat_online: 'Online Einkaufen',
      lg_none: 'Kein Einkauf', lg_low: 'bis 100 €', lg_high: 'über 100 €',
      wheel_empty: 'Noch keine Kategorien.<br>Tippe auf „+ Kategorie“.',
      amount: 'Betrag', store: 'Geschäft / Notiz', store_ph: 'z. B. Rewe, Aral, Amazon', date: 'Datum', beleg: 'Beleg',
      take_photo: 'Foto aufnehmen', from_gallery: 'Aus Galerie', save_gallery: 'Auch in Handy-Galerie speichern',
      save: 'Speichern', remove_photo: 'Entfernen', compressing: 'Foto wird verkleinert …', photo_ok: 'Beleg-Foto hinzugefügt', photo_err: 'Foto konnte nicht gelesen werden',
      saved_toast: 'Gespeichert · {a}', amount_zero: 'Bitte einen Betrag eingeben',
      day_total: 'Summe: {a}', day_empty: 'Kein Einkauf an diesem Tag – ein No-Spend-Day!', add_here: '+ Ausgabe an diesem Tag', pick_cat: 'Kategorie wählen',
      del_exp_t: 'Beleg löschen?', del_exp_d: 'Der Eintrag und sein Foto werden entfernt.', deleted: 'Gelöscht', no_store: 'ohne Notiz',
      new_cat: 'Neue Kategorie', edit_cat: 'Kategorie bearbeiten', cat_name: 'Name', cat_name_ph: 'z. B. Drogerie', color: 'Farbe', icon: 'Symbol',
      del_cat: 'Kategorie löschen', del_cat_t: 'Kategorie löschen?', del_cat_d: '„{n}“ verschwindet aus dem Rad. Bisherige Belege bleiben mit diesem Namen erhalten.',
      cat_saved: 'Kategorie gespeichert', cat_deleted: 'Kategorie gelöscht', name_needed: 'Bitte einen Namen eingeben', hold_hint: 'Tipp: Kategorie im Rad gedrückt halten, um sie zu bearbeiten.',
      g_daily: 'Alltag & Zuhause', g_move: 'Unterwegs & Reisen', g_food: 'Essen & Trinken', g_style: 'Beauty & Mode', g_fun: 'Freizeit & Technik', g_family: 'Familie, Tiere & Gesundheit',
      all: 'Alle', filter_ph: 'Nach Geschäft suchen …', list_empty: 'Noch keine Belege in diesem Monat.<br>Tippe im Rad auf eine Kategorie.',
      list_none: 'Keine Treffer für diesen Filter.', month_sum: '{a} · {n}', filtered: 'Gefiltert: {a}',
      search: 'Suche', search_ph: 'Geschäft, Notiz oder Kategorie …', search_none: 'Nichts gefunden.', search_hint: 'Durchsucht alle Monate.',
      h_budget: 'Budget', net: 'Nettogehalt', partner: 'Partner-Beitrag (optional)', fixed: 'Fixkosten gesamt',
      free_limit: 'Monatliches Frei-Budget', formula: 'Nettogehalt + Partner-Beitrag − Fixkosten', from_zw: 'Aus Zeitwert übernehmen', zw_ok: 'Werte aus Zeitwert übernommen',
      h_analysis: 'Analyse · {m}', by_cat: 'Nach Kategorie', avg: 'Ø pro Tag', total: 'Ausgegeben', count: 'Belege',
      days_none: 'No-Spend-Tage', days_low: 'Tage bis 100 €', days_high: 'Tage über 100 €', ana_empty: 'Für diesen Monat gibt es noch nichts zu analysieren.',
      budget_used: '{p} % vom Frei-Budget genutzt',
      h_data: 'Sprache & Daten', lang: 'Sprache', export: 'Backup exportieren (JSON)', import: 'Backup importieren', with_photos: 'Fotos einschließen',
      exporting: 'Backup wird erstellt …', exp_ok: 'Backup erstellt', imp_t: 'Backup importieren?', imp_d: 'Alle aktuellen Daten und Fotos werden ersetzt.', imp_ok: 'Backup importiert', imp_err: 'Ungültige Backup-Datei',
      storage: 'Speicher auf diesem Gerät: {u}', privacy: '100 % privat: Alle Daten und Fotos bleiben nur auf diesem Gerät. Nichts wird an einen Server gesendet.',
      reset: 'Alle Daten löschen', reset_t: 'Wirklich alles löschen?', reset_d: 'Alle Belege, Fotos und Kategorien auf diesem Gerät werden gelöscht.', reset_ok: 'Alles gelöscht',
      cancel: 'Abbrechen', delete: 'Löschen', close: 'Schließen', back: 'Zurück', ok: 'OK', share_img: 'Speichern / Teilen', today: 'Heute', deleted_cat: 'gelöschte Kategorie'
    },
    tr: {
      tab_wheel: 'Çark', tab_receipts: 'Fişler', tab_budget: 'Bütçe & Analiz',
      free_budget: 'Serbest bütçe', left: 'kaldı', spent: 'harcandı', over: 'bütçe aşıldı',
      of: '{x} bütçeden', receipts_n: '{n} fiş', receipt_1: '1 fiş', no_budget: 'Bütçeni belirle', no_budget_s: 'Serbest bütçeni girmek için dokun',
      add_cat: '+ Kategori', edit: 'Düzenle', manage: 'Kategorileri yönet',
      cat_super: 'Süpermarket', cat_togo: 'Al-götür Yiyecek/İçecek', cat_tank: 'Benzinlik', cat_online: 'Online Alışveriş',
      lg_none: 'Harcama yok', lg_low: '100 €’ya kadar', lg_high: '100 € üzeri',
      wheel_empty: 'Henüz kategori yok.<br>„+ Kategori“ye dokun.',
      amount: 'Tutar', store: 'Mağaza / Not', store_ph: 'ör. Rewe, Aral, Amazon', date: 'Tarih', beleg: 'Fiş',
      take_photo: 'Fotoğraf çek', from_gallery: 'Galeriden', save_gallery: 'Telefon galerisine de kaydet',
      save: 'Kaydet', remove_photo: 'Kaldır', compressing: 'Fotoğraf küçültülüyor …', photo_ok: 'Fiş fotoğrafı eklendi', photo_err: 'Fotoğraf okunamadı',
      saved_toast: 'Kaydedildi · {a}', amount_zero: 'Lütfen bir tutar gir',
      day_total: 'Toplam: {a}', day_empty: 'Bu gün harcama yok – bir No-Spend-Day!', add_here: '+ Bu güne harcama ekle', pick_cat: 'Kategori seç',
      del_exp_t: 'Fiş silinsin mi?', del_exp_d: 'Kayıt ve fotoğrafı silinecek.', deleted: 'Silindi', no_store: 'notsuz',
      new_cat: 'Yeni kategori', edit_cat: 'Kategoriyi düzenle', cat_name: 'Ad', cat_name_ph: 'ör. Drogeri', color: 'Renk', icon: 'Sembol',
      del_cat: 'Kategoriyi sil', del_cat_t: 'Kategori silinsin mi?', del_cat_d: '„{n}“ çarktan kaldırılır. Geçmiş fişler bu adla korunur.',
      cat_saved: 'Kategori kaydedildi', cat_deleted: 'Kategori silindi', name_needed: 'Lütfen bir ad gir', hold_hint: 'İpucu: Düzenlemek için çarktaki kategoriye basılı tut.',
      g_daily: 'Günlük & Ev', g_move: 'Yolda & Seyahat', g_food: 'Yeme & İçme', g_style: 'Güzellik & Moda', g_fun: 'Boş zaman & Teknoloji', g_family: 'Aile, Hayvanlar & Sağlık',
      all: 'Tümü', filter_ph: 'Mağazaya göre ara …', list_empty: 'Bu ay henüz fiş yok.<br>Çarktaki bir kategoriye dokun.',
      list_none: 'Bu filtre için sonuç yok.', month_sum: '{a} · {n}', filtered: 'Filtrelenen: {a}',
      search: 'Ara', search_ph: 'Mağaza, not veya kategori …', search_none: 'Bir şey bulunamadı.', search_hint: 'Tüm aylarda arar.',
      h_budget: 'Bütçe', net: 'Net maaş', partner: 'Eş katkısı (isteğe bağlı)', fixed: 'Toplam sabit giderler',
      free_limit: 'Aylık serbest limit', formula: 'Net maaş + Eş katkısı − Sabit giderler', from_zw: 'Zeitwert’ten al', zw_ok: 'Zeitwert değerleri alındı',
      h_analysis: 'Analiz · {m}', by_cat: 'Kategoriye göre', avg: 'Günlük ort.', total: 'Harcanan', count: 'Fiş',
      days_none: 'Harcamasız gün', days_low: '100 €’ya kadar gün', days_high: '100 € üzeri gün', ana_empty: 'Bu ay için henüz analiz edilecek bir şey yok.',
      budget_used: 'Serbest bütçenin %{p} kadarı kullanıldı',
      h_data: 'Dil & Veri', lang: 'Dil', export: 'Yedeği dışa aktar (JSON)', import: 'Yedeği içe aktar', with_photos: 'Fotoğrafları dahil et',
      exporting: 'Yedek oluşturuluyor …', exp_ok: 'Yedek oluşturuldu', imp_t: 'Yedek içe aktarılsın mı?', imp_d: 'Mevcut tüm veriler ve fotoğraflar değiştirilecek.', imp_ok: 'Yedek içe aktarıldı', imp_err: 'Geçersiz yedek dosyası',
      storage: 'Bu cihazdaki depolama: {u}', privacy: '%100 gizli: Tüm veriler ve fotoğraflar sadece bu cihazda kalır. Hiçbir sunucuya gönderilmez.',
      reset: 'Tüm verileri sil', reset_t: 'Gerçekten her şey silinsin mi?', reset_d: 'Bu cihazdaki tüm fişler, fotoğraflar ve kategoriler silinecek.', reset_ok: 'Her şey silindi',
      cancel: 'Vazgeç', delete: 'Sil', close: 'Kapat', back: 'Geri', ok: 'Tamam', share_img: 'Kaydet / Paylaş', today: 'Bugün', deleted_cat: 'silinmiş kategori'
    }
  };

  /* ---------------- Zustand ---------------- */
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const defaults = () => ({
    v: 1, lang: 'de',
    budget: { net: 0, partner: 0, fixed: 0 },
    cats: [
      { id: 'c1', key: 'super', name: '', color: '#BFE3C0', icon: 'cart' },
      { id: 'c2', key: 'togo', name: '', color: '#F6B88F', icon: 'coffee' },
      { id: 'c3', key: 'tank', name: '', color: '#BFD7F2', icon: 'fuel' },
      { id: 'c4', key: 'online', name: '', color: '#D9C7F0', icon: 'package' }
    ],
    exps: [],
    opt: { gallery: false, withPhotos: true }
  });
  let S;
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || 'null');
    S = raw ? Object.assign(defaults(), raw, { budget: Object.assign(defaults().budget, raw.budget), opt: Object.assign(defaults().opt, raw.opt) }) : defaults();
  } catch (e) { S = defaults(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Speicher voll'); } };

  /* ---------------- Helfer ---------------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const nf = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' });
  const nf0 = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 0 });
  const E = v => nf.format(Math.round((+v || 0) * 100) / 100);
  const Ek = v => v >= 1000 ? `${(v / 1000).toLocaleString('de-DE', { maximumFractionDigits: 1 })}k €` : `${nf0.format(v)} €`;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const t = (k, vars) => {
    let s = (I18N[S.lang] && I18N[S.lang][k]) ?? I18N.de[k] ?? k;
    if (vars) for (const v in vars) s = s.split('{' + v + '}').join(vars[v]);
    return s;
  };
  const loc = () => S.lang === 'tr' ? 'tr-TR' : 'de-DE';
  const pad = n => String(n).padStart(2, '0');
  const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const todayISO = () => iso(new Date());
  const parseNum = s => {
    s = String(s || '').replace(/[€\s]/g, '');
    if (!s) return 0;
    if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
    else if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
    const n = parseFloat(s); return isFinite(n) ? n : 0;
  };
  const inVal = v => v ? String(v).replace('.', ',') : '';
  const svgIcon = (k, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" ${extra}>${ICONS[k] || ICONS.sparkle}</svg>`;
  const reduced = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const catLabel = c => c ? (c.name || (c.key ? t('cat_' + c.key) : '')) : '';
  function expCat(e) {
    const c = S.cats.find(x => x.id === e.catId);
    return c ? { name: catLabel(c), color: c.color, icon: c.icon, live: true } : { name: e.catName || t('deleted_cat'), color: e.catColor || '#E0D6CE', icon: e.catIcon || 'sparkle', live: false };
  }

  /* ---------------- Monat ---------------- */
  let month = todayISO().slice(0, 7);
  const monthDate = mk => new Date(+mk.slice(0, 4), +mk.slice(5, 7) - 1, 1);
  const daysIn = mk => new Date(+mk.slice(0, 4), +mk.slice(5, 7), 0).getDate();
  const monthName = (mk, short) => monthDate(mk).toLocaleDateString(loc(), { month: short ? 'short' : 'long', year: 'numeric' });
  function shiftMonth(d) { const x = monthDate(month); x.setMonth(x.getMonth() + d); month = iso(x).slice(0, 7); }
  const freeBudget = () => (+S.budget.net || 0) + (+S.budget.partner || 0) - (+S.budget.fixed || 0);
  function monthData(mk = month) {
    const list = S.exps.filter(e => e.date.startsWith(mk));
    const byDay = {}, byCat = {};
    let spent = 0;
    for (const e of list) {
      spent += e.amount;
      byDay[e.date] = (byDay[e.date] || 0) + e.amount;
      const k = e.catId;
      if (!byCat[k]) byCat[k] = { sum: 0, n: 0, e };
      byCat[k].sum += e.amount; byCat[k].n++;
    }
    const free = freeBudget();
    const today = todayISO(), tm = today.slice(0, 7);
    const dim = daysIn(mk);
    const elapsed = mk < tm ? dim : mk === tm ? +today.slice(8) : 0;
    let none = 0, low = 0, high = 0;
    for (let d = 1; d <= elapsed; d++) {
      const s = byDay[`${mk}-${pad(d)}`] || 0;
      if (s <= 0) none++; else if (s <= 100) low++; else high++;
    }
    return { list, byDay, byCat, spent, free, left: free - spent, count: list.length, elapsed, none, low, high, dim };
  }
  const dayClass = (dateStr, sum) => dateStr > todayISO() ? 'fut' : sum <= 0 ? 'none' : sum <= 100 ? 'low' : 'high';

  /* ---------------- IndexedDB (Fotos) ---------------- */
  const IDB = (() => {
    let dbp;
    const open = () => dbp || (dbp = new Promise((res, rej) => {
      const r = indexedDB.open('pfoetchen', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('photos');
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    }));
    const run = (mode, fn) => open().then(db => new Promise((res, rej) => {
      const tx = db.transaction('photos', mode);
      const rq = fn(tx.objectStore('photos'));
      tx.oncomplete = () => res(rq ? rq.result : undefined);
      tx.onerror = () => rej(tx.error);
      tx.onabort = () => rej(tx.error);
    }));
    return {
      get: k => run('readonly', s => s.get(k)),
      put: (k, v) => run('readwrite', s => s.put(v, k)),
      del: k => run('readwrite', s => s.delete(k)),
      keys: () => run('readonly', s => s.getAllKeys()),
      clear: () => run('readwrite', s => s.clear())
    };
  })();
  const urls = new Map();
  async function photoURL(key) {
    if (urls.has(key)) return urls.get(key);
    try {
      const b = await IDB.get(key);
      if (!b) return null;
      const u = URL.createObjectURL(b); urls.set(key, u); return u;
    } catch (e) { return null; }
  }
  function dropURL(key) { if (urls.has(key)) { URL.revokeObjectURL(urls.get(key)); urls.delete(key); } }
  function hydrate(root = document) {
    $$('img[data-photo]', root).forEach(async img => {
      const u = await photoURL(img.dataset.photo);
      if (u) img.src = u; else img.closest('.th') && img.remove();
    });
  }
  async function deletePhoto(id) {
    if (!id) return;
    try { await IDB.del(id); await IDB.del(id + '_t'); } catch (e) { }
    dropURL(id); dropURL(id + '_t');
  }

  /* Bild verkleinern: max. 1000 px Breite, JPEG 72 % */
  function loadImage(file) {
    return new Promise((res, rej) => {
      const u = URL.createObjectURL(file), img = new Image();
      img.onload = () => { URL.revokeObjectURL(u); res(img); };
      img.onerror = () => { URL.revokeObjectURL(u); rej(new Error('img')); };
      img.src = u;
    });
  }
  function toJpeg(img, maxW, q) {
    const sc = Math.min(1, maxW / img.naturalWidth);
    const c = document.createElement('canvas');
    c.width = Math.round(img.naturalWidth * sc); c.height = Math.round(img.naturalHeight * sc);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
    ctx.drawImage(img, 0, 0, c.width, c.height);
    return new Promise(r => c.toBlob(r, 'image/jpeg', q));
  }
  async function compress(file) {
    const img = await loadImage(file);
    let blob = await toJpeg(img, 1000, 0.72);
    if (blob && blob.size > 220000) blob = await toJpeg(img, 1000, 0.6);
    const thumb = await toJpeg(img, 220, 0.7);
    return { blob, thumb, orig: file };
  }
  async function shareOrDownload(blob, name) {
    try {
      const file = new File([blob], name, { type: blob.type || 'application/octet-stream' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file] }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    const u = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = u; a.download = name; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(u); a.remove(); }, 2000);
  }

  /* ---------------- Rechner ---------------- */
  function evalExpr(s) {
    if (!s) return 0;
    const toks = []; let num = '';
    for (const ch of s) {
      if (OPS.includes(ch)) { if (num !== '') { toks.push(parseFloat(num.replace(',', '.'))); num = ''; } toks.push(ch); }
      else num += ch;
    }
    if (num !== '') toks.push(parseFloat(num.replace(',', '.')));
    while (toks.length && typeof toks[toks.length - 1] === 'string') toks.pop();
    if (!toks.length) return 0;
    if (toks[0] === '−') toks.unshift(0);
    if (typeof toks[0] === 'string') toks.shift();
    const st = [toks[0]];
    for (let i = 1; i < toks.length; i += 2) {
      const op = toks[i], n = toks[i + 1];
      if (op === '×') st[st.length - 1] *= n;
      else if (op === '÷') st[st.length - 1] = n === 0 ? NaN : st[st.length - 1] / n;
      else st.push(op, n);
    }
    let r = st[0];
    for (let i = 1; i < st.length; i += 2) r = st[i] === '+' ? r + st[i + 1] : r - st[i + 1];
    return isFinite(r) ? Math.round(r * 100) / 100 : NaN;
  }
  const exprPretty = s => s.replace(/([+−×÷])/g, ' $1 ');

  /* ---------------- Katzen (SVG) ---------------- */
  const CAT = (heart = false) => `<svg viewBox="0 0 80 70" aria-hidden="true">
    <path class="tail" d="M14 66 C3 58 3 44 13 39" stroke="#E8964F" stroke-width="7" fill="none" stroke-linecap="round"/>
    <ellipse cx="40" cy="76" rx="28" ry="15" fill="#F0A35E"/>
    <path d="M17 34 L19 11 L34 25 Z" fill="#F0A35E"/><path d="M63 34 L61 11 L46 25 Z" fill="#F0A35E"/>
    <path d="M21 29 L22 17 L30 25 Z" fill="#F6C6C9"/><path d="M59 29 L58 17 L50 25 Z" fill="#F6C6C9"/>
    <ellipse cx="40" cy="43" rx="25" ry="21" fill="#F0A35E"/>
    <path d="M34 25 l1 6 M40 23 v7 M46 25 l-1 6" stroke="#D9823F" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M27 42 q4 -4.5 8 0 M45 42 q4 -4.5 8 0" stroke="#4A3B32" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    <ellipse cx="26" cy="50" rx="4" ry="2.5" fill="#F6B3B9" opacity=".85"/><ellipse cx="54" cy="50" rx="4" ry="2.5" fill="#F6B3B9" opacity=".85"/>
    <path d="M38 47 h4 l-2 2.4 z" fill="#D9788A"/>
    <path d="M40 49.5 q-2 3 -5 1.5 M40 49.5 q2 3 5 1.5" stroke="#4A3B32" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <path d="M17 46 l-9 -2 M17 50 l-9 1 M63 46 l9 -2 M63 50 l9 1" stroke="#C9A38A" stroke-width="1.1" stroke-linecap="round"/>
    <g class="paw"><ellipse cx="68" cy="60" rx="8" ry="9" fill="#F0A35E" stroke="#E08A45" stroke-width="1"/><path d="M64.5 54 v3 M68 53 v3 M71.5 54 v3" stroke="#D9823F" stroke-width="1.4" stroke-linecap="round"/></g>
    ${heart ? '<path class="heart" d="M40 8 c-3 -5 -10 -2 -8 3 c1 3 8 7 8 7 c0 0 7 -4 8 -7 c2 -5 -5 -8 -8 -3z" fill="#E8798A"/>' : ''}
  </svg>`;
  const SLEEPY = `<svg viewBox="0 0 100 70" aria-hidden="true">
    <g class="breathe"><ellipse cx="56" cy="50" rx="33" ry="16" fill="#F0A35E"/>
    <path d="M50 36 q3 6 0 12 M60 35 q3 6 0 12 M70 37 q3 6 0 11" stroke="#D9823F" stroke-width="2.2" fill="none" stroke-linecap="round"/></g>
    <path d="M86 52 C93 64 66 70 44 64" stroke="#E8964F" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M18 41 L20 26 L29 35 Z" fill="#F0A35E"/><path d="M35 35 L42 24 L44 39 Z" fill="#F0A35E"/>
    <circle cx="30" cy="47" r="14" fill="#F0A35E"/>
    <path d="M22 47 q3 2.5 6 0 M33 47 q3 2.5 6 0" stroke="#4A3B32" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <ellipse cx="21" cy="52" rx="3" ry="1.8" fill="#F6B3B9" opacity=".8"/><ellipse cx="40" cy="52" rx="3" ry="1.8" fill="#F6B3B9" opacity=".8"/>
    <path d="M29.5 51 h2.4 l-1.2 1.3z" fill="#D9788A"/>
    <text class="zz" x="46" y="24" font-size="12">z</text><text class="zz b" x="55" y="15" font-size="9">z</text>
  </svg>`;
  function catHop() {
    if (reduced()) return;
    const el = document.createElement('div');
    el.className = 'hop ' + (Math.random() < .5 ? 'l' : 'r');
    el.innerHTML = CAT();
    $('#fx').appendChild(el);
    setTimeout(() => el.remove(), 1100);
  }
  let lastPop = 0;
  function catPop() {
    if (reduced() || Date.now() - lastPop < 1500) return;
    lastPop = Date.now();
    const el = document.createElement('div');
    el.className = 'pop'; el.innerHTML = CAT(true);
    $('#fx').appendChild(el);
    setTimeout(() => el.remove(), 2100);
    if (navigator.vibrate) try { navigator.vibrate(12); } catch (e) { }
  }
  let toastT;
  function toast(msg) {
    const el = $('#toast'); el.textContent = msg; el.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2200);
  }

  /* ---------------- Kopfzeile ---------------- */
  function renderTop() {
    $('#mLabel').textContent = monthName(month, window.innerWidth < 380);
    $('#freeLbl').textContent = t('free_budget');
    $('#freeVal').textContent = E(freeBudget());
    $('#btnLang').textContent = S.lang.toUpperCase();
    $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.documentElement.lang = S.lang;
  }

  /* ---------------- Ansicht: Rad ---------------- */
  let tab = 'wheel', slideIdx = 0, slideTimer = null, lastManual = 0, ro = null;
  function viewWheel() {
    const md = monthData();
    const cats = S.cats;
    const items = cats.map((c, i) => {
      const sum = md.byCat[c.id] ? md.byCat[c.id].sum : 0;
      return `<button type="button" class="cat-item" data-cat="${c.id}" style="--i:${i};--c:${c.color}" aria-label="${esc(catLabel(c))}">
        <span class="bub">${svgIcon(c.icon)}</span>${sum > 0 ? `<span class="sum">${Ek(sum)}</span>` : ''}<span class="nm">${esc(catLabel(c))}</span></button>`;
    }).join('');
    const neg = md.left < 0;
    const noBudget = md.free <= 0 && !(+S.budget.net);
    const slide1 = noBudget
      ? `<div class="slide" data-s="0"><div class="lab">${t('no_budget')}</div><div class="sub">${t('no_budget_s')}</div></div>`
      : `<div class="slide ${neg ? 'neg' : ''}" data-s="0"><div class="amt">${E(md.left)}</div><div class="lab">${neg ? t('over') : t('left')}</div><div class="sub">${t('of', { x: E(md.free) })}</div></div>`;
    const slide2 = `<div class="slide" data-s="1"><div class="amt">${E(md.spent)}</div><div class="lab">${t('spent')}</div><div class="sub">${md.count === 1 ? t('receipt_1') : t('receipts_n', { n: md.count })}</div></div>`;
    const ratio = md.free > 0 ? clamp(md.spent / md.free, 0, 1) : 0;
    return `<div class="home">
      <div class="wheel-area" id="wheelArea">
        <div class="w-tools">
          <button type="button" class="pill" data-act="newCat">${t('add_cat')}</button>
          <button type="button" class="ib solid" data-act="manage" aria-label="${t('manage')}"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg></button>
        </div>
        <div class="wheel anim" id="wheel">
          <svg class="orbit" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="none" stroke="#F6B88F" stroke-opacity=".35" stroke-width=".5" stroke-dasharray="1.2 2.2"/></svg>
          ${items}
          ${cats.length ? '' : `<div class="empty-wheel" style="inset:auto 0 0 0">${t('wheel_empty')}</div>`}
          <div class="center" id="center">
            <svg class="prog" viewBox="0 0 100 100"><circle class="bgc" cx="50" cy="50" r="46.5"/><circle class="fg ${md.left < 0 ? 'over' : ''}" cx="50" cy="50" r="46.5" pathLength="100" stroke-dasharray="0 100" data-ratio="${(ratio * 100).toFixed(1)}"/></svg>
            <div class="slides">${slide1}${slide2}</div>
            <div class="c-dots"><i></i><i></i></div>
          </div>
          <div class="sleepy" id="sleepy">${SLEEPY}</div>
        </div>
      </div>
      <div class="cal anim">${calendarHTML(md)}</div>
    </div>`;
  }
  function calendarHTML(md) {
    const first = monthDate(month);
    const offset = (first.getDay() + 6) % 7;
    const wd = [];
    for (let i = 0; i < 7; i++) wd.push(new Date(2024, 0, 1 + i).toLocaleDateString(loc(), { weekday: 'short' }).replace('.', '').slice(0, S.lang === 'tr' ? 3 : 2));
    const today = todayISO();
    const photoDays = new Set(md.list.filter(e => e.photoId).map(e => e.date));
    let cells = '';
    for (let i = 0; i < offset; i++) cells += '<span class="day blank"></span>';
    for (let d = 1; d <= md.dim; d++) {
      const ds = `${month}-${pad(d)}`, sum = md.byDay[ds] || 0;
      cells += `<button type="button" class="day ${dayClass(ds, sum)} ${ds === today ? 'today' : ''} ${photoDays.has(ds) ? 'has-photo' : ''}" data-day="${ds}" style="--i:${d}" aria-label="${ds} ${E(sum)}">${d}</button>`;
    }
    return `<div class="cal-wd">${wd.map(w => `<span>${w}</span>`).join('')}</div><div class="cal-grid">${cells}</div>
      <div class="legend"><span><i style="background:var(--pink)"></i>${t('lg_none')}</span><span><i style="background:var(--green)"></i>${t('lg_low')}</span><span><i style="background:var(--coral)"></i>${t('lg_high')}</span></div>`;
  }
  function layoutWheel() {
    const area = $('#wheelArea'), wheel = $('#wheel');
    if (!area || !wheel) return;
    const ws = Math.max(180, Math.min(area.clientWidth, area.clientHeight) - 2);
    wheel.style.setProperty('--ws', ws + 'px');
    const items = $$('.cat-item', wheel), N = items.length;
    let s = clamp(ws * 0.17, 40, 66);
    if (N) s = Math.max(30, Math.min(s, Math.PI * (ws - s) / N * 0.74));
    const labels = N <= 10 && s >= 38;
    const R = labels ? ws / 2 - s * 0.8 - 6 : ws / 2 - s / 2 - 3;
    items.forEach((el, i) => {
      const a = (-90 + i * 360 / N) * Math.PI / 180;
      const x = ws / 2 + R * Math.cos(a) - s / 2;
      const y = ws / 2 + R * Math.sin(a) - s / 2 - (labels ? 7 : 0);
      el.style.setProperty('--s', s + 'px');
      el.style.setProperty('--x', x.toFixed(1) + 'px');
      el.style.setProperty('--y', y.toFixed(1) + 'px');
      const nm = $('.nm', el); if (nm) nm.style.display = labels ? '' : 'none';
    });
    const cd = Math.max(100, 2 * (R - s / 2) - (labels ? 30 : 16));
    const center = $('#center'); center.style.setProperty('--cd', cd + 'px');
    // Schlafende Katze an der Ringkante – in der größten Lücke Richtung unten rechts
    let ang = 40;
    if (N) {
      let best = 999;
      for (let i = 0; i < N; i++) {
        const mid = -90 + (i + 0.5) * 360 / N;
        const norm = ((mid % 360) + 360) % 360;
        const d = Math.abs(norm - 40);
        if (d < best) { best = d; ang = norm; }
      }
    }
    const sl = $('#sleepy'), sc = clamp(cd * 0.38, 42, 78), ar = ang * Math.PI / 180;
    sl.style.setProperty('--sc', sc + 'px');
    sl.style.left = (ws / 2 + (cd / 2 + 2) * Math.cos(ar)) + 'px';
    sl.style.top = (ws / 2 + (cd / 2 + 2) * Math.sin(ar)) + 'px';
  }
  function setSlide(i) {
    slideIdx = i;
    $$('#center .slide').forEach(s => {
      const k = +s.dataset.s;
      s.style.transform = `translateX(${(k - i) * 100}%)`;
      s.style.opacity = k === i ? 1 : 0;
    });
    $$('#center .c-dots i').forEach((d, k) => d.classList.toggle('on', k === i));
  }
  function startSlider() {
    clearInterval(slideTimer);
    setSlide(slideIdx);
    slideTimer = setInterval(() => {
      if (tab !== 'wheel' || !$('#center')) return clearInterval(slideTimer);
      if (Date.now() - lastManual < 7000 || $('#sheetHost').children.length) return;
      setSlide(slideIdx ? 0 : 1);
    }, 4000);
  }
  function mountWheel(anim) {
    const wheel = $('#wheel'); if (!wheel) return;
    if (!anim) { wheel.classList.remove('anim'); $('.cal').classList.remove('anim'); }
    layoutWheel();
    if (ro) ro.disconnect();
    if (window.ResizeObserver) { ro = new ResizeObserver(() => layoutWheel()); ro.observe($('#wheelArea')); }
    startSlider();
    requestAnimationFrame(() => setTimeout(() => {
      const fg = $('#center .fg'); if (fg) fg.setAttribute('stroke-dasharray', `${fg.dataset.ratio} 100`);
    }, anim ? 250 : 0));
    // Zentrum: Wischen oder Tippen
    const center = $('#center');
    let sx = null;
    center.addEventListener('pointerdown', e => { sx = e.clientX; });
    center.addEventListener('pointerup', e => {
      if (sx == null) return;
      const dx = e.clientX - sx; sx = null; lastManual = Date.now();
      if (!(+S.budget.net) && slideIdx === 0 && Math.abs(dx) < 10) { go('budget'); return; }
      if (dx < -25) setSlide(1); else if (dx > 25) setSlide(0); else setSlide(slideIdx ? 0 : 1);
    });
    // Kategorien: Tippen = Eingabe, Halten = Bearbeiten
    let lp = null, lpFired = false, start = null;
    wheel.addEventListener('contextmenu', e => e.preventDefault());
    wheel.addEventListener('pointerdown', e => {
      const it = e.target.closest('.cat-item'); if (!it) return;
      lpFired = false; start = [e.clientX, e.clientY];
      lp = setTimeout(() => { lpFired = true; if (navigator.vibrate) try { navigator.vibrate(15); } catch (x) { } openCatEditor(it.dataset.cat); }, 520);
    });
    const cancel = () => { clearTimeout(lp); lp = null; };
    wheel.addEventListener('pointermove', e => { if (start && Math.hypot(e.clientX - start[0], e.clientY - start[1]) > 10) cancel(); });
    wheel.addEventListener('pointercancel', cancel);
    wheel.addEventListener('pointerup', () => { cancel(); start = null; });
    wheel.addEventListener('click', e => {
      const it = e.target.closest('.cat-item'); if (!it) return;
      if (lpFired) { lpFired = false; return; }
      openEntry({ catId: it.dataset.cat });
    });
  }

  /* ---------------- Ansicht: Belege ---------------- */
  const filt = { cat: 'all', q: '' };
  function expRow(e, showDate) {
    const c = expCat(e);
    const th = e.photoId
      ? `<span class="th" style="background:${c.color}"><img data-photo="${e.photoId}_t" alt=""><span class="badge" style="background:${c.color}">${svgIcon(c.icon)}</span></span>`
      : `<span class="th" style="background:${c.color}">${svgIcon(c.icon)}</span>`;
    const sub = [c.name, showDate ? new Date(e.date + 'T12:00').toLocaleDateString(loc(), { day: '2-digit', month: '2-digit', year: 'numeric' }) : ''].filter(Boolean).join(' · ');
    return `<button type="button" class="exp" data-exp="${e.id}">${th}<span class="tx"><b>${esc(e.store || t('no_store'))}</b><span>${esc(sub)}</span></span><span class="am">${E(e.amount)}</span></button>`;
  }
  function viewReceipts() {
    const md = monthData();
    const chipCats = S.cats.map(c => ({ id: c.id, name: catLabel(c), color: c.color }));
    md.list.forEach(e => { if (!S.cats.find(c => c.id === e.catId) && !chipCats.find(x => x.id === e.catId)) chipCats.push({ id: e.catId, name: e.catName, color: e.catColor }); });
    if (filt.cat !== 'all' && !chipCats.find(c => c.id === filt.cat)) filt.cat = 'all';
    return `<div class="page">
      <div class="card" style="padding:12px">
        <div class="row between"><h2 style="margin:0">${t('tab_receipts')} <small>${monthName(month)}</small></h2><b>${E(md.spent)}</b></div>
        <div class="chips mt">
          <button type="button" class="chip ${filt.cat === 'all' ? 'on' : ''}" data-fcat="all">${t('all')}</button>
          ${chipCats.map(c => `<button type="button" class="chip ${filt.cat === c.id ? 'on' : ''}" data-fcat="${esc(c.id)}"><i style="background:${c.color}"></i>${esc(c.name)}</button>`).join('')}
        </div>
        <input class="inp" id="fq" placeholder="${esc(t('filter_ph'))}" value="${esc(filt.q)}" autocomplete="off" style="margin-top:4px">
      </div>
      <div id="rlist"></div>
    </div>`;
  }
  function renderReceiptList() {
    const box = $('#rlist'); if (!box) return;
    const md = monthData();
    if (!md.list.length) { box.innerHTML = `<div class="empty">${SLEEPY}${t('list_empty')}</div>`; return; }
    const q = filt.q.trim().toLowerCase();
    const list = md.list.filter(e => (filt.cat === 'all' || e.catId === filt.cat) && (!q || (e.store || '').toLowerCase().includes(q)))
      .sort((a, b) => b.date.localeCompare(a.date) || b.created - a.created);
    if (!list.length) { box.innerHTML = `<div class="empty">${SLEEPY}${t('list_none')}</div>`; return; }
    const groups = {};
    list.forEach(e => (groups[e.date] = groups[e.date] || []).push(e));
    const ftotal = list.reduce((s, e) => s + e.amount, 0);
    box.innerHTML = (filt.cat !== 'all' || q ? `<p class="small center-t">${t('filtered', { a: E(ftotal) })}</p>` : '') +
      Object.keys(groups).map(d => {
        const sum = groups[d].reduce((s, e) => s + e.amount, 0);
        const lbl = new Date(d + 'T12:00').toLocaleDateString(loc(), { weekday: 'long', day: 'numeric', month: 'long' });
        return `<div class="dgroup"><h3><span>${d === todayISO() ? t('today') + ' · ' : ''}${lbl}</span><span>${E(sum)}</span></h3>${groups[d].map(e => expRow(e)).join('')}</div>`;
      }).join('');
    hydrate(box);
  }

  /* ---------------- Ansicht: Budget & Analyse ---------------- */
  function zwData() {
    try {
      const z = JSON.parse(localStorage.getItem('zeitwert.v1') || 'null');
      if (!z || !z.profile) return null;
      const f = { m: 1, q: 1 / 3, y: 1 / 12 };
      const fixed = (z.fixed || []).reduce((s, it) => s + (+it.amount || 0) * (f[it.freq] || 1), 0);
      return { net: +z.profile.net || 0, partner: +z.profile.partner || 0, fixed: Math.round(fixed * 100) / 100 };
    } catch (e) { return null; }
  }
  function donutSVG(parts, total) {
    const r = 52, c = 2 * Math.PI * r; let st = 0;
    const segs = parts.map(p => {
      const len = c * p.v / total, l = Math.max(0, len - (parts.length > 1 && len > 5 ? 2.5 : 0));
      const s = `<circle class="sg" cx="70" cy="70" r="${r}" stroke="${p.color}" stroke-dasharray="${l.toFixed(2)} ${(c - l).toFixed(2)}" stroke-dashoffset="${(-st).toFixed(2)}" style="--c:${c.toFixed(2)}"/>`;
      st += len; return s;
    }).join('');
    return `<svg class="donut" viewBox="0 0 140 140"><circle cx="70" cy="70" r="${r}" fill="none" stroke="#F7EFE8" stroke-width="18"/>${segs}
      <text x="70" y="68" text-anchor="middle" font-size="15" font-weight="800" fill="#4A3B32">${E(total).replace(/,\d\d/, '')}</text>
      <text x="70" y="85" text-anchor="middle" font-size="10" fill="#8A7466">${t('spent')}</text></svg>`;
  }
  function viewBudget() {
    const md = monthData(), zw = zwData();
    const parts = Object.entries(md.byCat).map(([id, v]) => { const c = expCat(v.e); return { id, v: v.sum, n: v.n, color: c.color, name: c.name, icon: c.icon }; }).sort((a, b) => b.v - a.v);
    const avg = md.elapsed ? md.spent / md.elapsed : 0;
    const used = md.free > 0 ? md.spent / md.free * 100 : 0;
    return `<div class="page">
      <div class="card" data-card="budget">
        <h2>${t('h_budget')}</h2>
        <div class="field"><label>${t('net')}</label><div class="euro"><input class="inp" inputmode="decimal" data-b="net" value="${esc(inVal(S.budget.net))}" placeholder="0"></div></div>
        <div class="field"><label>${t('partner')}</label><div class="euro"><input class="inp" inputmode="decimal" data-b="partner" value="${esc(inVal(S.budget.partner))}" placeholder="0"></div></div>
        <div class="field"><label>${t('fixed')}</label><div class="euro"><input class="inp" inputmode="decimal" data-b="fixed" value="${esc(inVal(S.budget.fixed))}" placeholder="0"></div></div>
        <div class="formula"><span>${t('free_limit')}</span><b id="freeOut">${E(freeBudget())}</b><span>${t('formula')}</span></div>
        ${zw ? `<button type="button" class="btn line full mt" data-act="fromZw">${t('from_zw')}</button>` : ''}
      </div>
      <div class="card">
        <h2>${t('h_analysis', { m: monthName(month) })}</h2>
        <div class="kpis">
          <div class="kpi"><div class="l">${t('total')}</div><div class="v">${E(md.spent)}</div></div>
          <div class="kpi"><div class="l">${t('avg')}</div><div class="v">${E(avg)}</div></div>
          <div class="kpi"><div class="l">${t('count')}</div><div class="v">${md.count}</div></div>
          <div class="kpi"><div class="l">${t('free_budget')}</div><div class="v ${md.left < 0 ? 'neg' : ''}" style="${md.left < 0 ? 'color:#C75D5D' : ''}">${E(md.left)}</div></div>
          <div class="kpi pink"><div class="l">${t('days_none')}</div><div class="v">${md.none}</div></div>
          <div class="kpi green"><div class="l">${t('days_low')}</div><div class="v">${md.low}</div></div>
          <div class="kpi coral"><div class="l">${t('days_high')}</div><div class="v">${md.high}</div></div>
          <div class="kpi"><div class="l">${t('h_budget')}</div><div class="v" style="font-size:14px;line-height:1.3">${md.free > 0 ? t('budget_used', { p: Math.round(used) }) : '—'}</div></div>
        </div>
        <h2 class="mt" style="font-size:15px">${t('by_cat')}</h2>
        ${parts.length ? `<div class="ana">${donutSVG(parts, md.spent)}<div class="leg-list">${parts.map(p => `<div class="li"><span class="ic" style="background:${p.color}">${svgIcon(p.icon)}</span><span>${esc(p.name)}<span class="pc">${Math.round(p.v / md.spent * 100)} % · ${p.n === 1 ? t('receipt_1') : t('receipts_n', { n: p.n })}</span></span><b>${E(p.v)}</b></div>`).join('')}</div></div>`
          : `<div class="empty">${SLEEPY}${t('ana_empty')}</div>`}
      </div>
      <div class="card">
        <h2>${t('h_data')}</h2>
        <div class="row between"><span class="muted">${t('lang')}</span>
          <div class="chips" style="padding:0">${['de', 'tr'].map(l => `<button type="button" class="chip ${S.lang === l ? 'on' : ''}" data-act="lang" data-lang="${l}">${l === 'de' ? 'Deutsch' : 'Türkçe'}</button>`).join('')}</div></div>
        <p class="small mt">${t('privacy')}</p>
        <label class="check"><input type="checkbox" id="withPhotos" ${S.opt.withPhotos ? 'checked' : ''}>${t('with_photos')}</label>
        <div style="display:flex;flex-direction:column;gap:8px">
          <button type="button" class="btn full" data-act="export">${t('export')}</button>
          <button type="button" class="btn soft full" data-act="import">${t('import')}</button>
        </div>
        <p class="small center-t mt" id="storeInfo"></p>
        <button type="button" class="btn danger full mt" data-act="reset">${t('reset')}</button>
        <p class="small center-t mt">Pfötchen v1.0 · 🐾</p>
      </div>
    </div>`;
  }
  async function storageInfo() {
    const el = $('#storeInfo'); if (!el || !navigator.storage || !navigator.storage.estimate) return;
    try {
      const e = await navigator.storage.estimate();
      el.textContent = t('storage', { u: (e.usage / 1048576).toLocaleString('de-DE', { maximumFractionDigits: 1 }) + ' MB' });
    } catch (x) { }
  }

  /* ---------------- Rendering & Navigation ---------------- */
  function renderView(anim = true) {
    clearInterval(slideTimer);
    if (ro) { ro.disconnect(); ro = null; }
    const v = $('#view');
    v.innerHTML = tab === 'wheel' ? viewWheel() : tab === 'receipts' ? viewReceipts() : viewBudget();
    v.style.overflowY = tab === 'wheel' ? 'hidden' : 'auto';
    v.classList.remove('enter'); if (anim && tab !== 'wheel') { void v.offsetWidth; v.classList.add('enter'); }
    $$('#tabbar button').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
    renderTop();
    if (tab === 'wheel') mountWheel(anim);
    if (tab === 'receipts') renderReceiptList();
    if (tab === 'budget') storageInfo();
  }
  function go(next) {
    if (next === tab) return;
    tab = next; catHop(); renderView(true); $('#view').scrollTop = 0;
  }
  function setLang(l) { S.lang = l; save(); closeSheetAll(); renderView(false); }

  /* ---------------- Sheets ---------------- */
  const stack = [];
  function openSheet(render, opts = {}) {
    if (!opts.replace) stack.push(render); else stack[stack.length - 1] = render;
    drawSheet(true);
  }
  function drawSheet(fresh) {
    const host = $('#sheetHost');
    const render = stack[stack.length - 1];
    if (!render) { host.innerHTML = ''; return; }
    const r = render();
    const isNew = !host.firstElementChild;
    host.innerHTML = `<div class="sheet-wrap"><div class="backdrop" data-act="sheetClose"></div>
      <div class="sheet" role="dialog" aria-modal="true" ${isNew ? '' : 'style="animation:none"'}>
        <div class="sheet-cat">${CAT()}</div>
        <div class="sh-head" id="shHead"><div class="grip"></div>
          <div class="sh-title">
            ${stack.length > 1 ? `<button type="button" class="ib" data-act="sheetBack" aria-label="${t('back')}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M15 5l-7 7 7 7"/></svg></button>` : '<span></span>'}
            <h2>${r.title}</h2>
            <button type="button" class="ib" data-act="sheetClose" aria-label="${t('close')}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
          </div></div>
        <div class="sh-body">${r.body}</div>
      </div></div>`;
    if (!isNew) { const c = $('.sheet-cat', host); if (c) c.remove(); }
    const sheet = $('.sheet', host);
    if (r.mount) r.mount(sheet);
    hydrate(sheet);
    dragToClose($('#shHead'), sheet);
  }
  function sheetBack() { stack.pop(); if (!stack.length) return closeSheetAll(); drawSheet(); }
  function closeSheetAll() {
    const host = $('#sheetHost'), w = $('.sheet-wrap', host);
    stack.length = 0;
    if (!w) return;
    w.classList.add('closing');
    setTimeout(() => { if (!stack.length) host.innerHTML = ''; }, 240);
  }
  function dragToClose(handle, sheet) {
    let y0 = null, dy = 0;
    handle.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; y0 = e.clientY; dy = 0; sheet.style.transition = 'none'; handle.setPointerCapture(e.pointerId); });
    handle.addEventListener('pointermove', e => { if (y0 == null) return; dy = Math.max(0, e.clientY - y0); sheet.style.transform = `translateY(${dy}px)`; });
    const end = () => {
      if (y0 == null) return; y0 = null;
      sheet.style.transition = 'transform .25s';
      if (dy > 110) closeSheetAll(); else sheet.style.transform = '';
    };
    handle.addEventListener('pointerup', end); handle.addEventListener('pointercancel', end);
  }
  const refreshAfterChange = () => { renderTop(); renderView(false); };

  /* ---------- Eingabe-Sheet ---------- */
  let entry = null;
  function defaultDate() {
    const td = todayISO();
    return td.startsWith(month) ? td : `${month}-01`;
  }
  function openEntry({ catId, date, editId }) {
    const ex = editId ? S.exps.find(e => e.id === editId) : null;
    entry = {
      catId: ex ? ex.catId : catId, editId: ex ? ex.id : null,
      expr: ex ? String(ex.amount).replace('.', ',') : '',
      date: ex ? ex.date : (date || defaultDate()), store: ex ? ex.store : '',
      photo: null, photoId: ex ? ex.photoId : null, removePhoto: false
    };
    catHop();
    openSheet(entrySheet);
  }
  function entryCat() {
    const c = S.cats.find(x => x.id === entry.catId);
    if (c) return { name: catLabel(c), color: c.color, icon: c.icon, live: true };
    const ex = S.exps.find(e => e.id === entry.editId);
    return ex ? expCat(ex) : { name: '', color: '#E0D6CE', icon: 'sparkle' };
  }
  function entrySheet() {
    const c = entryCat();
    const keys = ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', ',', '0', 'del', '+', 'C', '='];
    const label = k => k === 'del' ? '⌫' : k;
    return {
      title: `<span class="cat-head" style="justify-content:center"><span class="bub" style="background:${c.color}">${svgIcon(c.icon)}</span>${esc(c.name)}</span>`,
      body: `
        <div class="display" id="disp"><div class="ex" id="dEx"></div><div class="res" id="dRes"></div></div>
        <div class="keys">${keys.map(k => `<button type="button" data-k="${k}" class="${OPS.includes(k) ? 'op' : k === '=' ? 'eq' : k === 'C' ? 'cl' : ''}" ${k === '=' ? 'style="grid-column:span 3"' : ''}>${label(k)}</button>`).join('')}</div>
        <div class="grid2">
          <div class="field"><label>${t('store')}</label><input class="inp" id="eStore" value="${esc(entry.store)}" placeholder="${esc(t('store_ph'))}" autocomplete="off" list="storeList"></div>
          <div class="field"><label>${t('date')}</label><input class="inp" type="date" id="eDate" value="${entry.date}"></div>
        </div>
        <datalist id="storeList">${[...new Set(S.exps.map(e => e.store).filter(Boolean))].slice(-40).map(s => `<option value="${esc(s)}">`).join('')}</datalist>
        <div class="field" style="margin:12px 0 0"><label>${t('beleg')}</label></div>
        <div id="photoBox"></div>
        <label class="check"><input type="checkbox" id="eGal" ${S.opt.gallery ? 'checked' : ''}>${t('save_gallery')}</label>
        <button type="button" class="btn full" data-act="saveEntry">${t('save')}</button>
        ${c.live && entry.catId ? `<p class="small center-t mt">${t('hold_hint')}</p>` : ''}`,
      mount: sh => { updDisplay(); renderPhotoBox(); }
    };
  }
  function updDisplay() {
    const ex = $('#dEx'), res = $('#dRes'); if (!ex) return;
    ex.textContent = /[+−×÷]/.test(entry.expr.slice(1)) ? exprPretty(entry.expr) : '';
    const r = evalExpr(entry.expr);
    res.textContent = isNaN(r) ? '—' : E(r);
  }
  function press(k) {
    let e = entry.expr; const last = e.slice(-1);
    const cur = e.split(/[+−×÷]/).pop();
    if (k === 'C') e = '';
    else if (k === 'del') e = e.slice(0, -1);
    else if (k === '=') { const r = evalExpr(e); if (!isNaN(r)) e = String(r).replace('.', ',').replace('-', '−'); }
    else if (OPS.includes(k)) {
      if (!e && k !== '−') return;
      if (OPS.includes(last)) e = e.slice(0, -1) + k; else if (last === ',') e = e.slice(0, -1) + k; else e += k;
    } else if (k === ',') { if (cur.includes(',')) return; e += cur === '' ? '0,' : ','; }
    else {
      if (cur.includes(',') && cur.split(',')[1].length >= 2) return;
      if (cur === '0') e = e.slice(0, -1);
      if (e.length > 48) return;
      e += k;
    }
    entry.expr = e; updDisplay();
  }
  function renderPhotoBox() {
    const box = $('#photoBox'); if (!box) return;
    const has = entry.photo || (entry.photoId && !entry.removePhoto);
    if (has) {
      box.innerHTML = `<div class="photo-prev"><img id="pPrev" alt="">
        <span class="small">${entry.photo ? Math.round(entry.photo.blob.size / 1024) + ' KB · JPEG' : t('beleg')}</span>
        <button type="button" class="btn danger small" data-act="removePhoto">${t('remove_photo')}</button></div>`;
      const img = $('#pPrev');
      if (entry.photo) { img.src = URL.createObjectURL(entry.photo.thumb); img.onload = () => URL.revokeObjectURL(img.src); }
      else photoURL(entry.photoId + '_t').then(u => { if (u) img.src = u; });
    } else {
      box.innerHTML = `<div class="photo-row">
        <button type="button" class="btn soft" data-act="camera">📷 ${t('take_photo')}</button>
        <button type="button" class="btn soft" data-act="gallery">🖼️ ${t('from_gallery')}</button></div>`;
    }
  }
  async function onPhotoFile(file) {
    if (!file || !entry) return;
    toast(t('compressing'));
    try {
      entry.photo = await compress(file);
      entry.removePhoto = false;
      renderPhotoBox(); catPop(); toast(t('photo_ok'));
    } catch (e) { toast(t('photo_err')); }
  }
  async function saveEntry() {
    entry.store = $('#eStore').value.trim();
    entry.date = $('#eDate').value || defaultDate();
    const gal = $('#eGal').checked;
    S.opt.gallery = gal;
    const amt = evalExpr(entry.expr);
    if (!(amt > 0)) { const d = $('#disp'); d.classList.remove('shake'); void d.offsetWidth; d.classList.add('shake'); toast(t('amount_zero')); return; }
    // Galerie zuerst (braucht die Nutzer-Geste)
    if (gal && entry.photo) shareOrDownload(entry.photo.orig, `Beleg-${entry.date}-${(entry.store || 'Pfoetchen').replace(/[^\w-]+/g, '_')}.jpg`);
    let photoId = entry.photoId;
    try {
      if ((entry.removePhoto || entry.photo) && photoId) { await deletePhoto(photoId); photoId = null; }
      if (entry.photo) { photoId = uid(); await IDB.put(photoId, entry.photo.blob); await IDB.put(photoId + '_t', entry.photo.thumb); }
    } catch (e) { toast(t('photo_err')); }
    const c = entryCat();
    const old = entry.editId ? S.exps.find(e => e.id === entry.editId) : null;
    const rec = {
      id: old ? old.id : uid(), amount: amt, catId: entry.catId,
      catName: c.name, catColor: c.color, catIcon: c.icon,
      store: entry.store, date: entry.date, created: old ? old.created : Date.now(), photoId: photoId || null
    };
    if (old) Object.assign(old, rec); else S.exps.push(rec);
    save();
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { });
    if (!entry.date.startsWith(month)) month = entry.date.slice(0, 7);
    closeSheetAll(); entry = null;
    refreshAfterChange(); catPop(); toast(t('saved_toast', { a: E(amt) }));
  }

  /* ---------- Tages-Sheet ---------- */
  function openDay(ds) {
    openSheet(() => {
      const list = S.exps.filter(e => e.date === ds).sort((a, b) => b.created - a.created);
      const sum = list.reduce((s, e) => s + e.amount, 0);
      const title = new Date(ds + 'T12:00').toLocaleDateString(loc(), { weekday: 'long', day: 'numeric', month: 'long' });
      return {
        title: esc(title),
        body: `<p class="center-t" style="margin:0 0 10px"><span class="chip" style="display:inline-flex;background:var(--${dayClass(ds, sum) === 'none' ? 'pink' : dayClass(ds, sum) === 'low' ? 'green' : dayClass(ds, sum) === 'high' ? 'coral' : 'future'})">${t('day_total', { a: E(sum) })}</span></p>
          ${list.length ? list.map(e => expRow(e)).join('') : `<div class="empty">${SLEEPY}${t('day_empty')}</div>`}
          <button type="button" class="btn line full mt" data-act="addOnDay" data-day="${ds}">${t('add_here')}</button>`
      };
    });
    catHop();
  }
  function openPickCat(ds) {
    openSheet(() => ({
      title: t('pick_cat'),
      body: `<div class="icons" style="grid-template-columns:repeat(auto-fill,minmax(88px,1fr))">${S.cats.map(c => `<button type="button" data-act="pickCat" data-cat="${c.id}" data-day="${ds}" style="aspect-ratio:auto;padding:10px 4px;display:flex;flex-direction:column;gap:6px;align-items:center"><span class="bub" style="width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:${c.color}">${svgIcon(c.icon)}</span><span class="small" style="color:var(--ink);font-weight:700">${esc(catLabel(c))}</span></button>`).join('')}</div>
        <button type="button" class="btn line full mt" data-act="newCat">${t('add_cat')}</button>`
    }));
  }

  /* ---------- Detail-Sheet ---------- */
  function openDetail(id) {
    openSheet(() => {
      const e = S.exps.find(x => x.id === id);
      if (!e) return { title: '', body: '' };
      const c = expCat(e);
      return {
        title: `<span class="cat-head" style="justify-content:center"><span class="bub" style="background:${c.color}">${svgIcon(c.icon)}</span>${esc(c.name)}</span>`,
        body: `${e.photoId ? `<img class="det-photo" data-photo="${e.photoId}" data-act="viewer" data-id="${e.photoId}" alt="${esc(t('beleg'))}">` : ''}
          <div class="det-amt">${E(e.amount)}</div>
          <div class="det-meta">${esc(e.store || t('no_store'))} · ${new Date(e.date + 'T12:00').toLocaleDateString(loc(), { weekday: 'short', day: '2-digit', month: 'long', year: 'numeric' })}</div>
          <div class="actions">
            <button type="button" class="btn soft" data-act="editExp" data-id="${e.id}">${t('edit')}</button>
            <button type="button" class="btn danger" data-act="delExp" data-id="${e.id}">${t('delete')}</button>
          </div>`
      };
    });
  }

  /* ---------- Kategorie-Editor ---------- */
  let ced = null;
  function openCatEditor(id) {
    const c = id ? S.cats.find(x => x.id === id) : null;
    ced = c ? { id: c.id, name: catLabel(c), color: c.color, icon: c.icon, key: c.key } : { id: null, name: '', color: PALETTE[S.cats.length % PALETTE.length], icon: 'bag' };
    catHop();
    openSheet(catSheet);
  }
  function catSheet() {
    return {
      title: ced.id ? t('edit_cat') : t('new_cat'),
      body: `<div class="preview"><span class="bub" id="cPrev" style="background:${ced.color}">${svgIcon(ced.icon)}</span><b id="cPrevN">${esc(ced.name || t('new_cat'))}</b></div>
        <div class="field"><label>${t('cat_name')}</label><input class="inp" id="cName" value="${esc(ced.name)}" placeholder="${esc(t('cat_name_ph'))}" maxlength="28" autocomplete="off"></div>
        <div class="field"><label>${t('color')}</label><div class="colors">${PALETTE.map(p => `<button type="button" class="sw ${p === ced.color ? 'on' : ''}" data-color="${p}" style="background:${p}" aria-label="${p}"></button>`).join('')}</div></div>
        <div class="field" style="margin:0"><label>${t('icon')} · 50</label></div>
        ${ICON_GROUPS.map(([g, list]) => `<div class="ig-title">${t(g)}</div><div class="icons">${list.map(k => `<button type="button" data-icon="${k}" class="${k === ced.icon ? 'on' : ''}" aria-label="${k}">${svgIcon(k)}</button>`).join('')}</div>`).join('')}
        <div style="position:sticky;bottom:0;padding-top:12px;background:linear-gradient(transparent,var(--bg) 30%)">
          <button type="button" class="btn full" data-act="saveCat">${t('save')}</button>
          ${ced.id ? `<button type="button" class="btn danger full mt" data-act="delCat" data-id="${ced.id}">${t('del_cat')}</button>` : ''}
        </div>`,
      mount: sh => {
        $('#cName', sh).addEventListener('input', e => { ced.name = e.target.value; $('#cPrevN').textContent = ced.name || t('new_cat'); });
      }
    };
  }
  function saveCat() {
    const name = ($('#cName').value || '').trim();
    if (!name) { toast(t('name_needed')); $('#cName').focus(); return; }
    if (ced.id) {
      const c = S.cats.find(x => x.id === ced.id);
      if (c) {
        if (!(c.key && name === t('cat_' + c.key))) { c.name = name; }
        c.color = ced.color; c.icon = ced.icon;
      }
    } else S.cats.push({ id: uid(), key: '', name, color: ced.color, icon: ced.icon });
    save(); toast(t('cat_saved'));
    afterCatChange();
    refreshAfterChange(); catPop();
  }
  function afterCatChange() {
    if (stack[stack.length - 1] === catSheet) stack.pop();
    if (stack.length) drawSheet(); else closeSheetAll();
  }
  async function delCat(id) {
    const c = S.cats.find(x => x.id === id); if (!c) return;
    const n = catLabel(c);
    if (!(await confirmModal(t('del_cat_t'), t('del_cat_d', { n: esc(n) }), t('delete'), true))) return;
    S.exps.forEach(e => { if (e.catId === id) { e.catName = n; e.catColor = c.color; e.catIcon = c.icon; } });
    S.cats = S.cats.filter(x => x.id !== id);
    save(); toast(t('cat_deleted'));
    afterCatChange();
    refreshAfterChange(); catPop();
  }
  function openManage() {
    catHop();
    openSheet(() => ({
      title: t('manage'),
      body: `<div class="mlist">${S.cats.map(c => `<div class="mrow"><span class="bub" style="background:${c.color}">${svgIcon(c.icon)}</span><b>${esc(catLabel(c))}</b>
          <button type="button" class="ib solid" data-act="editCat" data-id="${c.id}" aria-label="${t('edit')}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg></button>
          <button type="button" class="ib solid" data-act="delCat" data-id="${c.id}" aria-label="${t('delete')}" style="color:#C75D5D"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg></button></div>`).join('')}</div>
        <button type="button" class="btn full mt" data-act="newCat">${t('add_cat')}</button>
        <p class="small center-t mt">${t('hold_hint')}</p>`
    }));
  }

  /* ---------- Suche ---------- */
  function openSearch() {
    catHop();
    openSheet(() => ({
      title: t('search'),
      body: `<input class="inp" id="sq" placeholder="${esc(t('search_ph'))}" autocomplete="off"><p class="small mt">${t('search_hint')}</p><div id="sres" class="mt"></div>`,
      mount: sh => {
        const inp = $('#sq', sh);
        const run = () => {
          const q = inp.value.trim().toLowerCase(), box = $('#sres');
          if (!q) { box.innerHTML = ''; return; }
          const res = S.exps.filter(e => (e.store || '').toLowerCase().includes(q) || expCat(e).name.toLowerCase().includes(q) || String(e.amount).replace('.', ',').includes(q))
            .sort((a, b) => b.date.localeCompare(a.date)).slice(0, 100);
          box.innerHTML = res.length ? `<p class="small">${E(res.reduce((s, e) => s + e.amount, 0))} · ${res.length}</p>` + res.map(e => expRow(e, true)).join('') : `<div class="empty">${SLEEPY}${t('search_none')}</div>`;
          hydrate(box);
        };
        inp.addEventListener('input', run);
        setTimeout(() => inp.focus(), 350);
      }
    }));
  }

  /* ---------------- Vollbild-Viewer mit Zoom ---------------- */
  async function openViewer(photoId) {
    const u = await photoURL(photoId); if (!u) return;
    const host = $('#viewerHost');
    host.innerHTML = `<div class="viewer"><div class="v-bar"><button type="button" data-v="close">✕ ${t('close')}</button><button type="button" data-v="share">${t('share_img')}</button></div><img src="${u}" alt=""></div>`;
    const v = $('.viewer', host), img = $('img', v);
    img.style.transformOrigin = 'center center';
    let s = 1, x = 0, y = 0, pts = new Map(), d0 = 0, s0 = 1, last = null, lastTap = 0;
    const apply = () => { img.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${s})`; };
    apply();
    v.addEventListener('click', async e => {
      const b = e.target.closest('[data-v]'); if (!b) return;
      if (b.dataset.v === 'close') host.innerHTML = '';
      else { const blob = await IDB.get(photoId); if (blob) shareOrDownload(blob, `Beleg-${photoId}.jpg`); }
    });
    v.addEventListener('pointerdown', e => {
      if (e.target.closest('[data-v]')) return;
      pts.set(e.pointerId, [e.clientX, e.clientY]); v.setPointerCapture(e.pointerId);
      if (pts.size === 2) { const [a, b] = [...pts.values()]; d0 = Math.hypot(a[0] - b[0], a[1] - b[1]); s0 = s; }
      last = [e.clientX, e.clientY];
      const now = Date.now();
      if (pts.size === 1 && now - lastTap < 300) { s = s > 1 ? 1 : 2.6; if (s === 1) { x = 0; y = 0; } img.style.transition = 'transform .25s'; apply(); setTimeout(() => img.style.transition = '', 260); }
      lastTap = now;
    });
    v.addEventListener('pointermove', e => {
      if (!pts.has(e.pointerId)) return;
      pts.set(e.pointerId, [e.clientX, e.clientY]);
      if (pts.size === 2) { const [a, b] = [...pts.values()]; s = clamp(s0 * Math.hypot(a[0] - b[0], a[1] - b[1]) / d0, 1, 5); }
      else if (s > 1 && last) { x += e.clientX - last[0]; y += e.clientY - last[1]; }
      last = [e.clientX, e.clientY]; apply();
    });
    const up = e => { pts.delete(e.pointerId); if (s <= 1.02) { s = 1; x = 0; y = 0; apply(); } last = pts.size ? [...pts.values()][0] : null; };
    v.addEventListener('pointerup', up); v.addEventListener('pointercancel', up);
  }

  /* ---------------- Modal ---------------- */
  function confirmModal(title, text, ok, danger) {
    return new Promise(res => {
      const h = $('#modalHost');
      h.innerHTML = `<div class="modal"><div class="modal-box" role="dialog" aria-modal="true"><h3>${title}</h3><p>${text}</p>
        <div class="modal-actions"><button type="button" class="btn soft small" data-m="0">${t('cancel')}</button><button type="button" class="btn small ${danger ? 'danger' : ''}" data-m="1">${ok}</button></div></div></div>`;
      $('.modal', h).addEventListener('click', e => {
        const b = e.target.closest('[data-m]');
        if (!b && !e.target.classList.contains('modal')) return;
        h.innerHTML = ''; res(!!b && b.dataset.m === '1');
      });
    });
  }

  /* ---------------- Backup ---------------- */
  const blobToDataURL = b => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(b); });
  async function exportBackup() {
    toast(t('exporting'));
    const out = { app: 'pfoetchen', v: 1, exported: new Date().toISOString(), state: S, photos: {} };
    if (S.opt.withPhotos) {
      try { for (const k of await IDB.keys()) { const b = await IDB.get(k); if (b) out.photos[k] = await blobToDataURL(b); } } catch (e) { }
    }
    await shareOrDownload(new Blob([JSON.stringify(out)], { type: 'application/json' }), `pfoetchen-backup-${todayISO()}.json`);
    toast(t('exp_ok'));
  }
  async function importBackup(file) {
    try {
      const data = JSON.parse(await file.text());
      if (!data || data.app !== 'pfoetchen' || !data.state || !Array.isArray(data.state.exps)) throw new Error('bad');
      if (!(await confirmModal(t('imp_t'), t('imp_d'), t('import')))) return;
      await IDB.clear(); urls.forEach(u => URL.revokeObjectURL(u)); urls.clear();
      for (const [k, d] of Object.entries(data.photos || {})) { const b = await (await fetch(d)).blob(); await IDB.put(k, b); }
      S = Object.assign(defaults(), data.state);
      save(); renderView(false); toast(t('imp_ok')); catPop();
    } catch (e) { toast(t('imp_err')); }
  }

  /* ---------------- Ereignisse ---------------- */
  const ACT = {
    sheetClose: () => closeSheetAll(),
    sheetBack: () => sheetBack(),
    newCat: () => openCatEditor(null),
    manage: () => openManage(),
    editCat: b => openCatEditor(b.dataset.id),
    delCat: b => delCat(b.dataset.id),
    saveCat: () => saveCat(),
    saveEntry: () => saveEntry(),
    camera: () => $('#fileCam').click(),
    gallery: () => $('#fileGal').click(),
    removePhoto: () => { entry.photo = null; entry.removePhoto = true; renderPhotoBox(); },
    addOnDay: b => openPickCat(b.dataset.day),
    pickCat: b => { const ds = b.dataset.day; closeSheetAll(); setTimeout(() => openEntry({ catId: b.dataset.cat, date: ds }), 260); },
    editExp: b => { const id = b.dataset.id; closeSheetAll(); setTimeout(() => openEntry({ editId: id }), 260); },
    delExp: async b => {
      if (!(await confirmModal(t('del_exp_t'), t('del_exp_d'), t('delete'), true))) return;
      const e = S.exps.find(x => x.id === b.dataset.id);
      if (e) { await deletePhoto(e.photoId); S.exps = S.exps.filter(x => x.id !== e.id); save(); }
      closeSheetAll(); refreshAfterChange(); toast(t('deleted'));
    },
    viewer: b => openViewer(b.dataset.id),
    lang: b => setLang(b.dataset.lang),
    fromZw: () => {
      const z = zwData(); if (!z) return;
      Object.assign(S.budget, z); save(); renderView(false); toast(t('zw_ok')); catPop();
    },
    export: () => exportBackup(),
    import: () => $('#fileImport').click(),
    reset: async () => {
      if (!(await confirmModal(t('reset_t'), t('reset_d'), t('delete'), true))) return;
      const lang = S.lang;
      try { await IDB.clear(); } catch (e) { }
      urls.forEach(u => URL.revokeObjectURL(u)); urls.clear();
      S = defaults(); S.lang = lang; save(); tab = 'wheel'; renderView(true); toast(t('reset_ok'));
    }
  };

  document.addEventListener('click', e => {
    const a = e.target.closest('[data-act]');
    if (a && ACT[a.dataset.act]) { ACT[a.dataset.act](a); return; }
    const k = e.target.closest('[data-k]');
    if (k && entry) { press(k.dataset.k); return; }
    const sw = e.target.closest('[data-color]');
    if (sw && ced) { ced.color = sw.dataset.color; $$('.sw').forEach(x => x.classList.toggle('on', x === sw)); $('#cPrev').style.background = ced.color; return; }
    const ic = e.target.closest('[data-icon]');
    if (ic && ced) { ced.icon = ic.dataset.icon; $$('[data-icon]').forEach(x => x.classList.toggle('on', x === ic)); $('#cPrev').innerHTML = svgIcon(ced.icon); return; }
    const ex = e.target.closest('[data-exp]');
    if (ex) {
      const img = e.target.closest('.th img');
      const rec = S.exps.find(x => x.id === ex.dataset.exp);
      if (img && rec && rec.photoId) openViewer(rec.photoId); else openDetail(ex.dataset.exp);
      return;
    }
    const day = e.target.closest('[data-day].day');
    if (day) { openDay(day.dataset.day); return; }
    const fc = e.target.closest('[data-fcat]');
    if (fc) { filt.cat = fc.dataset.fcat; $$('[data-fcat]').forEach(x => x.classList.toggle('on', x === fc)); renderReceiptList(); return; }
    const tb = e.target.closest('#tabbar [data-tab]');
    if (tb) go(tb.dataset.tab);
  });
  document.addEventListener('input', e => {
    const el = e.target;
    if (el.dataset.b) {
      S.budget[el.dataset.b] = Math.max(0, parseNum(el.value)); save();
      const o = $('#freeOut'); if (o) o.textContent = E(freeBudget());
      renderTop();
    } else if (el.id === 'fq') { filt.q = el.value; renderReceiptList(); }
    else if (el.id === 'withPhotos') { S.opt.withPhotos = el.checked; save(); }
  });
  document.addEventListener('change', e => {
    const el = e.target;
    if (el.dataset.b) catPop();
    if (el.id === 'withPhotos') { S.opt.withPhotos = el.checked; save(); }
    if (el.id === 'fileCam' || el.id === 'fileGal') { onPhotoFile(el.files[0]); el.value = ''; }
    if (el.id === 'fileImport') { if (el.files[0]) importBackup(el.files[0]); el.value = ''; }
  });
  document.addEventListener('keydown', e => {
    if (!entry || !$('#disp') || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
    const map = { '+': '+', '-': '−', '*': '×', '/': '÷', ',': ',', '.': ',', Enter: '=', Backspace: 'del', Escape: 'C' };
    if (/^\d$/.test(e.key)) press(e.key); else if (map[e.key]) { e.preventDefault(); press(map[e.key]); }
  });
  $('#mPrev').addEventListener('click', () => { shiftMonth(-1); renderView(true); });
  $('#mNext').addEventListener('click', () => { shiftMonth(1); renderView(true); });
  $('#btnLang').addEventListener('click', () => setLang(S.lang === 'de' ? 'tr' : 'de'));
  $('#btnSearch').addEventListener('click', openSearch);
  window.addEventListener('resize', () => renderTop());
  // Tageswechsel / Rückkehr in die App: Kalender aktualisieren
  document.addEventListener('visibilitychange', () => { if (!document.hidden && tab === 'wheel' && !stack.length) renderView(false); });

  /* ---------------- Start ---------------- */
  renderView(true);
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { }));
  }
})();
