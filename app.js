const I18N = {
  en: { logoTagline: 'Invoice Builder', navNew: 'New Invoice', navHistory: 'History', navClear: 'Clear Form', pageTitle: 'New Invoice', templateLabel: 'Invoice Style', tplModern: 'Modern', tplLuxury: 'Luxury', tplReceipt: 'Receipt', jumpPreview: 'Preview', copyWhatsapp: 'Copy', sendWhatsapp: 'Send WA', printPdf: 'Save PDF', shopDetails: 'Shop Info', autoSaved: 'Saved', uploadLogo: 'Logo', brandColor: 'Brand Color', shopNamePH: 'Shop / Business Name', shopPhonePH: '+962 7X XXX XXXX', cliqLabel: 'CliQ / Payment', currencyLabel: 'Currency', customerOrder: 'Customer', newInvoice: '+ New', invoiceNoLabel: 'Invoice #', invoiceDateLabel: 'Date', statusLabel: 'Status', statusCod: 'Cash on Delivery', statusUnpaid: 'Unpaid', statusPaid: 'Paid', customerNameLabel: 'Customer Name', customerPhoneLabel: 'Customer Phone (WhatsApp)', customerAddressLabel: 'Area / Notes', itemsTitle: 'Items', addItem: '+ Add', colItem: 'Item & Variant', colQty: 'Qty', colPrice: 'Price', colTotal: 'Total', totalsTitle: 'Totals & Extras', deliveryFeeLabel: 'Delivery Fee', discountLabel: 'Discount', qrUrlLabel: 'QR Link (Instagram / WhatsApp)', promoLabel: 'Next-Order Promo', enablePromo: 'Active', footerNoteLabel: 'Thank You Note', showStampLabel: 'Stamp', invoiceHeading: 'INVOICE', invoiceNoShort: '#', dateShort: 'Date', billTo: 'Bill / Deliver To', subtotal: 'Subtotal', grandTotal: 'Total Due', promoTag: 'SPECIAL OFFER', scanQr: 'Scan to follow', defaultShopName: 'Your Shop Name', itemPH: 'Product or service name', itemNotePH: 'Variant (e.g. Size: M • Black)', copiedToast: '✓ WhatsApp summary copied!', savedHistoryToast: '✓ Invoice saved to history!', confirmClear: 'Clear all fields and reset the form?', historyTitle: 'Saved Invoices', saveNow: '+ Save Current', historyEmpty: 'No saved invoices yet. Click "+ Save Current" or print/send an invoice to store it here.', loadBtn: 'Load', dupBtn: 'Duplicate', darkModeBtn: 'Dark Mode', lightModeBtn: 'Light Mode', langBtn: 'العربية', stampPaid: 'PAID', stampCod: 'CASH ON DELIVERY', stampUnpaid: 'PENDING' },
  ar: { logoTagline: 'منشئ الفواتير', navNew: 'فاتورة جديدة', navHistory: 'السجل', navClear: 'مسح النموذج', pageTitle: 'فاتورة جديدة', templateLabel: 'تصميم الفاتورة', tplModern: 'عصري', tplLuxury: 'فاخر', tplReceipt: 'إيصال', jumpPreview: 'معاينة', copyWhatsapp: 'نسخ', sendWhatsapp: 'إرسال واتساب', printPdf: 'حفظ PDF', shopDetails: 'بيانات المتجر', autoSaved: 'محفوظ', uploadLogo: 'شعار', brandColor: 'لون المتجر', shopNamePH: 'اسم المتجر أو النشاط', shopPhonePH: '+962 7X XXX XXXX', cliqLabel: 'CliQ / الدفع', currencyLabel: 'العملة', customerOrder: 'بيانات العميل', newInvoice: '+ جديد', invoiceNoLabel: 'رقم الفاتورة', invoiceDateLabel: 'التاريخ', statusLabel: 'الحالة', statusCod: 'الدفع عند الاستلام', statusUnpaid: 'غير مدفوع', statusPaid: 'مدفوع', customerNameLabel: 'اسم العميل', customerPhoneLabel: 'هاتف العميل (واتساب)', customerAddressLabel: 'المنطقة / ملاحظات', itemsTitle: 'المنتجات', addItem: '+ إضافة', colItem: 'الصنف والمواصفات', colQty: 'الكمية', colPrice: 'السعر', colTotal: 'المجموع', totalsTitle: 'الإجماليات والإضافات', deliveryFeeLabel: 'رسوم التوصيل', discountLabel: 'الخصم', qrUrlLabel: 'رابط QR (إنستغرام / واتساب)', promoLabel: 'عرض للطلب القادم', enablePromo: 'تفعيل', footerNoteLabel: 'رسالة شكر', showStampLabel: 'ختم', invoiceHeading: 'فاتورة', invoiceNoShort: 'رقم', dateShort: 'التاريخ', billTo: 'إلى العميل', subtotal: 'المجموع الفرعي', grandTotal: 'الإجمالي المستحق', promoTag: 'عرض خاص', scanQr: 'امسح للمتابعة', defaultShopName: 'اسم متجرك', itemPH: 'اسم المنتج أو الخدمة', itemNotePH: 'مواصفات (مثال: قياس M • أسود)', copiedToast: '✓ تم نسخ ملخص الواتساب!', savedHistoryToast: '✓ تم حفظ الفاتورة في السجل!', confirmClear: 'هل تريد مسح جميع الحقول وإعادة تعيين النموذج؟', historyTitle: 'الفواتير المحفوظة', saveNow: '+ حفظ الحالية', historyEmpty: 'لا توجد فواتير محفوظة بعد. اضغط "+ حفظ الحالية" أو اطبع/أرسل فاتورة لحفظها هنا.', loadBtn: 'فتح', dupBtn: 'تكرار', darkModeBtn: 'الوضع الداكن', lightModeBtn: 'الوضع الفاتح', langBtn: 'English', stampPaid: 'مدفوع', stampCod: 'الدفع عند الاستلام', stampUnpaid: 'معلّق' }
};
const STORAGE_KEY = 'fatorakit_v5';
const HISTORY_KEY = 'fatorakit_history_v1';
const $ = id => document.getElementById(id);
let lang = 'en', theme = 'dark', template = 'modern', color = '#2563eb', logoUrl = '';
let items = [{ name: 'Custom Hoodie', note: 'Size: L • Black', qty: 1, price: 18 }];
function createInvoiceNumber() { return `INV-${Date.now()}`; }
let history = [];

function fmt(n, cur) { return `${Number(n || 0).toFixed(2)} ${cur}`; }
function toast(msg) { const t = $('toast'); t.textContent = msg; t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 2300); }
function hexRgba(h, a) { const c = h.replace('#', ''); return `rgba(${parseInt(c.slice(0, 2), 16)},${parseInt(c.slice(2, 4), 16)},${parseInt(c.slice(4, 6), 16)},${a})`; }
function totals() { const sub = items.reduce((s, i) => s + i.qty * i.price, 0); const del = Math.max(0, +$('deliveryFee').value || 0); const disc = Math.min(sub, Math.max(0, +$('discount').value || 0)); return { sub, del, disc, grand: Math.max(0, sub + del - disc) }; }
function normalizePhoneForWA(raw) {
  let digits = (raw || '').replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('00')) digits = digits.slice(2);
  if (digits.length === 10 && digits.startsWith('07')) digits = '962' + digits.slice(1);
  return digits;
}
function compressLogo(file, maxSize = 240) {
  return new Promise(resolve => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const w = Math.round(img.width * scale), h = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = w; canvas.height = h;
        canvas.getContext('2d').drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/png', 0.85));
      };
      img.onerror = () => resolve(reader.result);
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
function normalizeQrLink(raw) {
  let value = (raw || '').trim();
  if (!value) return '';
  if (value.startsWith('@')) value = `https://www.instagram.com/${value.slice(1).replace(/^\/+|\/+$/g, '')}/`;
  else if (/^(www\.)?instagram\.com\//i.test(value)) value = `https://${value}`;
  else if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(value)) value = `https://${value}`;
  try {
    const url = new URL(value);
    if (!['http:', 'https:'].includes(url.protocol) || !url.hostname.includes('.')) return '';
    // Instagram tracking parameters are not needed in a profile QR code.
    if (url.hostname.toLowerCase().replace(/^www\./, '') === 'instagram.com') {
      url.search = '';
      url.hash = '';
      if (!url.pathname.endsWith('/')) url.pathname += '/';
    }
    return url.href;
  } catch {
    return '';
  }
}
function drawOfflineQr(host, text) {
  if (!host) return;
  host.innerHTML = '';
  const link = normalizeQrLink(text);
  if (!link || typeof QRCode === 'undefined') return;

  // Render a compact QR, then add a standards-friendly white quiet zone.
  const source = document.createElement('div');
  new QRCode(source, {
    text: link,
    width: 200,
    height: 200,
    colorDark: '#000000',
    colorLight: '#ffffff',
    correctLevel: QRCode.CorrectLevel.M
  });
  const sourceCanvas = source.querySelector('canvas');
  if (!sourceCanvas) return;

  const padded = document.createElement('canvas');
  padded.width = 264;
  padded.height = 264;
  const ctx = padded.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, padded.width, padded.height);
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(sourceCanvas, 32, 32, 200, 200);

  const image = document.createElement('img');
  image.src = padded.toDataURL('image/png');
  image.alt = 'Scannable QR code';
  image.width = 264;
  image.height = 264;
  host.appendChild(image);
}
function setTheme(t) {
  theme = t; document.documentElement.setAttribute('data-theme', t);
  $('themeLabel').textContent = I18N[lang][t === 'dark' ? 'lightModeBtn' : 'darkModeBtn'];
  $('themeIcon').innerHTML = t === 'dark' ? '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>' : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
  const topTheme = $('topThemeToggle');
  if (topTheme) topTheme.querySelector('.theme-icon-slot').textContent = t === 'dark' ? '☀️' : '🌙';
}
function setColor(c) {
  color = c; document.documentElement.style.setProperty('--accent', c); document.documentElement.style.setProperty('--accent-soft', hexRgba(c, 0.14)); $('customColor').value = c;
  document.querySelectorAll('.swatch').forEach(s => s.classList.toggle('active', s.dataset.color?.toLowerCase() === c.toLowerCase()));
}
function setLogo(url) {
  logoUrl = url; const img = $('logoPreviewThumb'), ph = $('logoPlaceholder');
  if (url) { img.src = url; img.hidden = false; ph.style.display = 'none'; } else { img.hidden = true; ph.style.display = ''; }
}
function setTemplate(tpl) {
  template = tpl; $('invoicePreview').className = `paper tpl-${tpl}`;
  document.querySelectorAll('.tpl-pill').forEach(b => b.classList.toggle('active', b.dataset.tpl === tpl));
}
function setLang(l) {
  lang = l; document.documentElement.lang = l; document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
  $('langLabel').textContent = I18N[l].langBtn; $('themeLabel').textContent = I18N[l][theme === 'dark' ? 'lightModeBtn' : 'darkModeBtn'];
  document.querySelectorAll('[data-i18n]').forEach(el => { const k = el.getAttribute('data-i18n'); if (I18N[l][k]) el.textContent = I18N[l][k]; });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => { const k = el.getAttribute('data-i18n-placeholder'); if (I18N[l][k]) el.placeholder = I18N[l][k]; });
  const topLang = $('topLangToggle');
  if (topLang) topLang.querySelector('.lang-text-slot').textContent = l === 'ar' ? 'EN' : 'عربي';
  renderItems(); renderPreview();
}
function save() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ shopName: $('shopName').value, shopPhone: $('shopPhone').value, paymentInfo: $('paymentInfo').value, currency: $('currency').value, qrUrl: $('qrUrl').value, promoNote: $('promoNote').value, showPromo: $('showPromo').checked, footerNote: $('footerNote').value, showStamp: $('showStamp').checked, lang, theme, template, color, logoUrl })); } catch {}
}
function load() {
  const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('fatorakit_v4');
  if (!raw) return;
  try {
    const p = JSON.parse(raw);
    if (p.shopName) $('shopName').value = p.shopName;
    if (p.shopPhone) $('shopPhone').value = p.shopPhone;
    if (p.paymentInfo) $('paymentInfo').value = p.paymentInfo;
    if (p.currency) $('currency').value = p.currency;
    if (p.qrUrl) $('qrUrl').value = p.qrUrl;
    if (p.promoNote) $('promoNote').value = p.promoNote;
    if (typeof p.showPromo === 'boolean') $('showPromo').checked = p.showPromo;
    if (p.footerNote) $('footerNote').value = p.footerNote;
    if (typeof p.showStamp === 'boolean') $('showStamp').checked = p.showStamp;
    if (p.lang === 'ar' || p.lang === 'en') lang = p.lang;
    if (p.theme === 'dark' || p.theme === 'light') theme = p.theme;
    if (['modern', 'luxury', 'receipt'].includes(p.template)) template = p.template;
    if (p.color) color = p.color;
    if (p.logoUrl) logoUrl = p.logoUrl;
  } catch {}
}
function loadHistory() { try { history = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]'); } catch { history = []; } updateHistoryBadge(); }
function updateHistoryBadge() { const badge = $('historyCountBadge'); if (!badge) return; badge.textContent = history.length; badge.hidden = history.length === 0; }
function saveToHistory(notify = false) {
  const invNo = $('invoiceNo').value.trim() || 'INV-1001';
  const entry = { id: Date.now(), invoiceNo: invNo, invoiceDate: $('invoiceDate').value, orderStatus: $('orderStatus').value, customerName: $('customerName').value.trim(), customerPhone: $('customerPhone').value.trim(), customerAddress: $('customerAddress').value.trim(), deliveryFee: +$('deliveryFee').value || 0, discount: +$('discount').value || 0, currency: $('currency').value, items: JSON.parse(JSON.stringify(items)), grandTotal: totals().grand };
  const existingIdx = history.findIndex(h => h.invoiceNo === invNo);
  if (existingIdx >= 0) history.splice(existingIdx, 1);
  history.unshift(entry);
  if (history.length > 30) history = history.slice(0, 30);
  try { localStorage.setItem(HISTORY_KEY, JSON.stringify(history)); } catch {}
  updateHistoryBadge();
  if (notify) toast(I18N[lang].savedHistoryToast);
}
function applyHistoryEntry(entry, asDuplicate = false) {
  $('invoiceNo').value = asDuplicate ? createInvoiceNumber() : entry.invoiceNo;
  $('invoiceDate').value = asDuplicate ? new Date().toISOString().slice(0, 10) : entry.invoiceDate;
  $('orderStatus').value = entry.orderStatus || 'cod';
  $('customerName').value = entry.customerName || '';
  $('customerPhone').value = entry.customerPhone || '';
  $('customerAddress').value = entry.customerAddress || '';
  $('deliveryFee').value = entry.deliveryFee ?? 0;
  $('discount').value = entry.discount ?? 0;
  if (entry.currency) $('currency').value = entry.currency;
  items = entry.items?.length ? JSON.parse(JSON.stringify(entry.items)) : [{ name: '', note: '', qty: 1, price: 0 }];
  renderItems(); renderPreview(); $('historyModal').hidden = true;
}
function renderHistoryModal() {
  const list = $('historyList'), d = I18N[lang]; list.innerHTML = '';
  if (!history.length) { const empty = document.createElement('p'); empty.className = 'history-empty'; empty.textContent = d.historyEmpty; list.appendChild(empty); return; }
  history.forEach((entry, idx) => {
    const row = document.createElement('div'); row.className = 'history-item';
    const info = document.createElement('div'); info.className = 'history-info';
    const title = document.createElement('strong'); title.textContent = `${entry.invoiceNo} · ${entry.customerName || '—'}`;
    const sub = document.createElement('span'); sub.textContent = `${entry.invoiceDate || ''} • ${fmt(entry.grandTotal, entry.currency || 'JOD')}`;
    info.append(title, sub);
    const actions = document.createElement('div'); actions.className = 'history-actions';
    const loadBtn = document.createElement('button'); loadBtn.type = 'button'; loadBtn.className = 'btn btn-primary btn-sm'; loadBtn.textContent = d.loadBtn; loadBtn.addEventListener('click', () => applyHistoryEntry(entry, false));
    const dupBtn = document.createElement('button'); dupBtn.type = 'button'; dupBtn.className = 'btn btn-ghost btn-sm'; dupBtn.textContent = d.dupBtn; dupBtn.addEventListener('click', () => applyHistoryEntry(entry, true));
    const delBtn = document.createElement('button'); delBtn.type = 'button'; delBtn.className = 'remove-btn'; delBtn.textContent = '×'; delBtn.addEventListener('click', () => { history.splice(idx, 1); localStorage.setItem(HISTORY_KEY, JSON.stringify(history)); updateHistoryBadge(); renderHistoryModal(); });
    actions.append(loadBtn, dupBtn, delBtn); row.append(info, actions); list.appendChild(row);
  });
}
function renderItems() {
  const c = $('itemsContainer'); c.innerHTML = '';
  items.forEach((item, i) => {
    const g = document.createElement('div'); g.className = 'item-group';
    const row = document.createElement('div'); row.className = 'item-row';
    const nm = document.createElement('input'); nm.type = 'text'; nm.placeholder = I18N[lang].itemPH; nm.value = item.name; nm.addEventListener('input', e => { items[i].name = e.target.value; renderPreview(); });
    const qt = document.createElement('input'); qt.type = 'number'; qt.min = '1'; qt.value = item.qty; qt.addEventListener('input', e => { items[i].qty = Math.max(0, +e.target.value || 0); renderPreview(); });
    const pr = document.createElement('input'); pr.type = 'number'; pr.min = '0'; pr.step = '0.5'; pr.value = item.price; pr.addEventListener('input', e => { items[i].price = Math.max(0, +e.target.value || 0); renderPreview(); });
    const rm = document.createElement('button'); rm.type = 'button'; rm.className = 'remove-btn'; rm.textContent = '×'; rm.addEventListener('click', () => { if (items.length === 1) items[0] = { name: '', note: '', qty: 1, price: 0 }; else items.splice(i, 1); renderItems(); renderPreview(); });
    const nt = document.createElement('input'); nt.type = 'text'; nt.className = 'item-note-input'; nt.placeholder = I18N[lang].itemNotePH; nt.value = item.note || ''; nt.addEventListener('input', e => { items[i].note = e.target.value; renderPreview(); });
    row.append(nm, qt, pr, rm); g.append(row, nt); c.appendChild(g);
  });
}
function renderPreview() {
  const cur = $('currency').value, d = I18N[lang];
  $('prevShopName').textContent = $('shopName').value.trim() || d.defaultShopName;
  $('prevShopPhone').textContent = $('shopPhone').value.trim();
  $('prevPaymentInfo').textContent = $('paymentInfo').value.trim();
  $('prevInvoiceNo').textContent = $('invoiceNo').value.trim() || 'INV-1001';
  $('prevInvoiceDate').textContent = $('invoiceDate').value;
  $('prevCustomerName').textContent = $('customerName').value.trim() || '—';
  $('prevCustomerPhone').textContent = $('customerPhone').value.trim();
  $('prevCustomerAddress').textContent = $('customerAddress').value.trim();
  $('prevFooterNote').textContent = $('footerNote').value.trim();
  const prevLogo = $('prevLogo');
  if (logoUrl) { prevLogo.src = logoUrl; prevLogo.hidden = false; } else { prevLogo.hidden = true; }
  const sv = $('orderStatus').value, sb = $('prevStatusBadge');
  sb.className = `paper-status status-${sv}`;
  sb.textContent = { cod: d.statusCod, unpaid: d.statusUnpaid, paid: d.statusPaid }[sv] || d.statusCod;
  const stamp = $('prevStamp');
  stamp.textContent = { paid: d.stampPaid, cod: d.stampCod, unpaid: d.stampUnpaid }[sv] || d.stampCod;
  stamp.hidden = !$('showStamp').checked;
  const tbody = $('prevItemsBody'); tbody.innerHTML = '';
  items.forEach(it => {
    const tr = document.createElement('tr');
    const tdN = document.createElement('td'); tdN.textContent = it.name || '—';
    if (it.note?.trim()) { const sp = document.createElement('span'); sp.className = 'paper-item-note'; sp.textContent = it.note.trim(); tdN.appendChild(sp); }
    const tdQ = document.createElement('td'); tdQ.className = 'r'; tdQ.textContent = it.qty;
    const tdP = document.createElement('td'); tdP.className = 'r'; tdP.textContent = fmt(it.price, cur);
    const tdT = document.createElement('td'); tdT.className = 'r'; tdT.textContent = fmt(it.qty * it.price, cur);
    tr.append(tdN, tdQ, tdP, tdT); tbody.appendChild(tr);
  });
  const { sub, del, disc, grand } = totals();
  $('prevSubtotal').textContent = fmt(sub, cur);
  $('prevDelivery').textContent = fmt(del, cur);
  $('prevDiscount').textContent = `-${fmt(disc, cur)}`;
  $('prevGrandTotal').textContent = fmt(grand, cur);
  $('prevDeliveryRow').style.display = del > 0 ? '' : 'none';
  $('prevDiscountRow').style.display = disc > 0 ? '' : 'none';
  const promoEnabled = $('showPromo').checked, promo = $('promoNote').value.trim();
  $('prevPromoText').textContent = promo;
  $('prevPromoBox').hidden = !promoEnabled || !promo;
  const qrVal = normalizeQrLink($('qrUrl').value);
  if (qrVal) {
    $('prevQrBox').hidden = false;
    drawOfflineQr($('prevQrCanvas'), qrVal);
  } else {
    $('prevQrCanvas').innerHTML = '';
    $('prevQrBox').hidden = true;
  }
}
function buildWA() {
  const cur = $('currency').value, d = I18N[lang], isAr = lang === 'ar';
  const shop = $('shopName').value.trim() || d.defaultShopName, inv = $('invoiceNo').value.trim() || 'INV-1001';
  const customer = $('customerName').value.trim(), address = $('customerAddress').value.trim(), payment = $('paymentInfo').value.trim();
  const promo = $('showPromo').checked ? $('promoNote').value.trim() : '';
  const stTxt = { cod: d.statusCod, unpaid: d.statusUnpaid, paid: d.statusPaid }[$('orderStatus').value];
  const { sub, del, disc, grand } = totals();
  const itemLines = items
    .filter(i => i.name.trim() || i.price > 0)
    .map(i => `  - ${i.name || (isAr ? 'صنف' : 'Item')}${i.note?.trim() ? ` (${i.note.trim()})` : ''} | ${i.qty} x ${fmt(i.price, cur)} = ${fmt(i.qty * i.price, cur)}`);
  const lines = [
    `*${shop}*`,
    `${isAr ? 'رقم الفاتورة' : 'Invoice #'}: ${inv}`,
    customer ? `${isAr ? 'العميل' : 'Customer'}: ${customer}` : null,
    address ? `${isAr ? 'العنوان' : 'Delivery'}: ${address}` : null,
    `${isAr ? 'حالة الدفع' : 'Payment Status'}: ${stTxt}`,
    '',
    '------------------------------',
    `${isAr ? 'المنتجات' : 'ITEMS'}`,
    ...itemLines,
    '------------------------------',
    `${isAr ? 'المجموع الفرعي' : 'Subtotal'}: ${fmt(sub, cur)}`,
    del > 0 ? `${isAr ? 'التوصيل' : 'Delivery'}: ${fmt(del, cur)}` : null,
    disc > 0 ? `${isAr ? 'الخصم' : 'Discount'}: -${fmt(disc, cur)}` : null,
    `*${isAr ? "الإجمالي المستحق" : "TOTAL DUE"}: ${fmt(grand, cur)}*`,
    payment ? `${isAr ? 'الدفع عبر CliQ' : 'CliQ Payment'}: ${payment}` : null,
    promo ? `${isAr ? 'عرض خاص' : 'Special Offer'}: ${promo}` : null
  ];
  return lines.filter(line => line !== null && line !== '').join('\\n');
}
function init() {
  $('invoiceDate').value = new Date().toISOString().slice(0, 10);
  $('invoiceNo').value = `INV-${Math.floor(1000 + Math.random() * 9000)}`;
  load(); loadHistory(); setTheme(theme); setColor(color); setTemplate(template); setLogo(logoUrl); setLang(lang);
  ['shopName', 'shopPhone', 'paymentInfo', 'currency', 'invoiceNo', 'invoiceDate', 'orderStatus', 'customerName', 'customerPhone', 'customerAddress', 'deliveryFee', 'discount', 'qrUrl', 'promoNote', 'footerNote'].forEach(id => $(id).addEventListener('input', () => { save(); renderPreview(); }));
  $('showStamp').addEventListener('change', () => { save(); renderPreview(); });
  $('showPromo').addEventListener('change', () => { save(); renderPreview(); });
  document.querySelectorAll('.tpl-pill').forEach(b => b.addEventListener('click', () => { setTemplate(b.dataset.tpl); save(); }));
  document.querySelectorAll('.swatch').forEach(b => b.addEventListener('click', () => { setColor(b.dataset.color); save(); renderPreview(); }));
  $('customColor').addEventListener('input', e => { setColor(e.target.value); save(); renderPreview(); });
  $('logoInput').addEventListener('change', async e => { const f = e.target.files?.[0]; if (!f) return; setLogo(await compressLogo(f)); renderPreview(); save(); });
  $('addItemBtn').addEventListener('click', () => { items.push({ name: '', note: '', qty: 1, price: 0 }); renderItems(); renderPreview(); });
  $('newInvoiceBtn').addEventListener('click', () => { $('invoiceNo').value = `INV-${Math.floor(1000 + Math.random() * 9000)}`; $('customerName').value = ''; $('customerPhone').value = ''; $('customerAddress').value = ''; $('deliveryFee').value = 0; $('discount').value = 0; items = [{ name: '', note: '', qty: 1, price: 0 }]; renderItems(); renderPreview(); save(); });
  $('navNew').addEventListener('click', () => $('newInvoiceBtn').click());
  $('navClear').addEventListener('click', () => { if (!confirm(I18N[lang].confirmClear)) return; ['shopName', 'shopPhone', 'paymentInfo', 'qrUrl', 'promoNote', 'footerNote', 'customerName', 'customerPhone', 'customerAddress'].forEach(id => $(id).value = ''); $('deliveryFee').value = 0; $('discount').value = 0; setLogo(''); items = [{ name: '', note: '', qty: 1, price: 0 }]; renderItems(); renderPreview(); save(); });
  const openHistory = () => { renderHistoryModal(); $('historyModal').hidden = false; };
  $('navHistory').addEventListener('click', openHistory); $('topHistoryBtn').addEventListener('click', openHistory);
  $('closeHistoryBtn').addEventListener('click', () => { $('historyModal').hidden = true; });
  $('historyModal').addEventListener('click', e => { if (e.target === $('historyModal')) $('historyModal').hidden = true; });
  $('saveCurrentHistoryBtn').addEventListener('click', () => { saveToHistory(true); renderHistoryModal(); });
  $('jumpPreviewBtn').addEventListener('click', () => { $('previewSection').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  $('themeToggle').addEventListener('click', () => { setTheme(theme === 'dark' ? 'light' : 'dark'); save(); });
  $('langToggle').addEventListener('click', () => { setLang(lang === 'en' ? 'ar' : 'en'); save(); });
  $('topThemeToggle').addEventListener('click', () => { setTheme(theme === 'dark' ? 'light' : 'dark'); save(); });
  $('topLangToggle').addEventListener('click', () => { setLang(lang === 'en' ? 'ar' : 'en'); save(); });
  $('printBtn').addEventListener('click', async () => {
    saveToHistory(false);
    renderPreview();
    try { if (document.fonts?.ready) await document.fonts.ready; } catch {}
    const qrBox = $('prevQrBox');
    const qrHost = $('prevQrCanvas');
    const qrImage = qrHost.querySelector('img');
    if (!qrBox.hidden && qrHost && qrImage) {
      const dataUrl = qrImage.src;
      if (dataUrl) {
        const printImage = document.createElement('img');
        printImage.src = dataUrl;
        printImage.alt = 'QR code';
        printImage.width = 264;
        printImage.height = 264;
        printImage.style.cssText = 'display:block;width:72px;height:72px;object-fit:contain;background:#fff;';
        qrHost.replaceChildren(printImage);
        try { await printImage.decode(); } catch {}
      }
    }
    const restorePreview = () => renderPreview();
    window.addEventListener('afterprint', restorePreview, { once: true });
    window.print();
  });
  $('copyWhatsappBtn').addEventListener('click', async () => { saveToHistory(false); try { await navigator.clipboard.writeText(buildWA()); toast(I18N[lang].copiedToast); } catch { alert(buildWA()); } });
  $('sendWhatsappBtn').addEventListener('click', () => { saveToHistory(false); const msg = encodeURIComponent(buildWA()); const phone = normalizePhoneForWA($('customerPhone').value); window.open(phone ? `https://wa.me/${phone}?text=${msg}` : `https://wa.me/?text=${msg}`, '_blank', 'noopener,noreferrer'); });
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
}
init();
