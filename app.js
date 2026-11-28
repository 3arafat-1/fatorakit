const I18N = {
  en: {
    logoTagline: 'Invoice Builder',
    navNew: 'New Invoice',
    navClear: 'Clear Form',
    pageTitle: 'New Invoice',
    tplModern: 'Modern',
    tplLuxury: 'Luxury',
    tplReceipt: 'Receipt',
    copyWhatsapp: 'WhatsApp',
    printPdf: 'Save PDF',
    shopDetails: 'Shop Info',
    autoSaved: 'Saved',
    uploadLogo: 'Logo',
    brandColor: 'Brand Color',
    shopNamePH: 'Shop / Business Name',
    shopPhonePH: '+962 7X XXX XXXX',
    cliqLabel: 'CliQ / Payment',
    currencyLabel: 'Currency',
    customerOrder: 'Customer',
    newInvoice: '+ New',
    invoiceNoLabel: 'Invoice #',
    invoiceDateLabel: 'Date',
    statusLabel: 'Status',
    statusCod: 'Cash on Delivery',
    statusUnpaid: 'Unpaid',
    statusPaid: 'Paid',
    customerNameLabel: 'Customer Name',
    customerAddressLabel: 'Area / Notes',
    itemsTitle: 'Items',
    addItem: '+ Add',
    colItem: 'Item & Variant',
    colQty: 'Qty',
    colPrice: 'Price',
    colTotal: 'Total',
    totalsTitle: 'Totals & Extras',
    deliveryFeeLabel: 'Delivery Fee',
    discountLabel: 'Discount',
    qrUrlLabel: 'QR Link (Instagram / WhatsApp)',
    promoLabel: 'Next-Order Promo',
    enablePromo: 'Active',
    footerNoteLabel: 'Thank You Note',
    showStampLabel: 'Stamp',
    invoiceHeading: 'INVOICE',
    invoiceNoShort: '#',
    dateShort: 'Date',
    billTo: 'Bill / Deliver To',
    subtotal: 'Subtotal',
    grandTotal: 'Total Due',
    promoTag: 'SPECIAL OFFER',
    scanQr: 'Scan to follow',
    defaultShopName: 'Your Shop Name',
    itemPH: 'Product or service name',
    itemNotePH: 'Variant (e.g. Size: M • Black)',
    copiedToast: '✓ WhatsApp summary copied!',
    tabEditor: 'Edit',
    tabPreview: 'Invoice',
    darkModeBtn: 'Dark Mode',
    lightModeBtn: 'Light Mode',
    langBtn: 'العربية',
    stampPaid: 'PAID',
    stampCod: 'CASH ON DELIVERY',
    stampUnpaid: 'PENDING',
  },
  ar: {
    logoTagline: 'منشئ الفواتير',
    navNew: 'فاتورة جديدة',
    navClear: 'مسح النموذج',
    pageTitle: 'فاتورة جديدة',
    tplModern: 'عصري',
    tplLuxury: 'فاخر',
    tplReceipt: 'إيصال',
    copyWhatsapp: 'واتساب',
    printPdf: 'حفظ PDF',
    shopDetails: 'بيانات المتجر',
    autoSaved: 'محفوظ',
    uploadLogo: 'شعار',
    brandColor: 'لون المتجر',
    shopNamePH: 'اسم المتجر أو النشاط',
    shopPhonePH: '+962 7X XXX XXXX',
    cliqLabel: 'CliQ / الدفع',
    currencyLabel: 'العملة',
    customerOrder: 'بيانات العميل',
    newInvoice: '+ جديد',
    invoiceNoLabel: 'رقم الفاتورة',
    invoiceDateLabel: 'التاريخ',
    statusLabel: 'الحالة',
    statusCod: 'الدفع عند الاستلام',
    statusUnpaid: 'غير مدفوع',
    statusPaid: 'مدفوع',
    customerNameLabel: 'اسم العميل',
    customerAddressLabel: 'المنطقة / ملاحظات',
    itemsTitle: 'المنتجات',
    addItem: '+ إضافة',
    colItem: 'الصنف والمواصفات',
    colQty: 'الكمية',
    colPrice: 'السعر',
    colTotal: 'المجموع',
    totalsTitle: 'الإجماليات والإضافات',
    deliveryFeeLabel: 'رسوم التوصيل',
    discountLabel: 'الخصم',
    qrUrlLabel: 'رابط QR (إنستغرام / واتساب)',
    promoLabel: 'عرض للطلب القادم',
    enablePromo: 'تفعيل',
    footerNoteLabel: 'رسالة شكر',
    showStampLabel: 'ختم',
    invoiceHeading: 'فاتورة',
    invoiceNoShort: 'رقم',
    dateShort: 'التاريخ',
    billTo: 'إلى العميل',
    subtotal: 'المجموع الفرعي',
    grandTotal: 'الإجمالي المستحق',
    promoTag: 'عرض خاص',
    scanQr: 'امسح للمتابعة',
    defaultShopName: 'اسم متجرك',
    itemPH: 'اسم المنتج أو الخدمة',
    itemNotePH: 'مواصفات (مثال: قياس M • أسود)',
    copiedToast: '✓ تم نسخ ملخص الواتساب!',
    tabEditor: 'تعديل',
    tabPreview: 'الفاتورة',
    darkModeBtn: 'الوضع الداكن',
    lightModeBtn: 'الوضع الفاتح',
    langBtn: 'English',
    stampPaid: 'مدفوع',
    stampCod: 'الدفع عند الاستلام',
    stampUnpaid: 'معلّق',
  },
};

const STORAGE_KEY = 'fatorakit_v4';
const $ = id => document.getElementById(id);

let lang     = 'en';
let theme    = 'dark';
let template = 'modern';
let color    = '#2563eb';
let logoUrl  = '';
let items    = [{ name: 'Custom Hoodie', note: 'Size: L • Black', qty: 1, price: 18 }];

// ---- Helpers ----
function fmt(n, cur) { return `${Number(n||0).toFixed(2)} ${cur}`; }
function toast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2200);
}
function hexRgba(h, a) {
  const c = h.replace('#','');
  return `rgba(${parseInt(c.slice(0,2),16)},${parseInt(c.slice(2,4),16)},${parseInt(c.slice(4,6),16)},${a})`;
}
function totals() {
  const sub  = items.reduce((s,i) => s + i.qty*i.price, 0);
  const del  = Math.max(0, +$('deliveryFee').value||0);
  const disc = Math.max(0, +$('discount').value||0);
  return { sub, del, disc, grand: Math.max(0, sub+del-disc) };
}

// ---- Theme ----
function setTheme(t) {
  theme = t;
  document.documentElement.setAttribute('data-theme', t);
  $('themeLabel').textContent = I18N[lang][t==='dark'?'lightModeBtn':'darkModeBtn'];
  $('themeIcon').innerHTML = t === 'dark'
    ? '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>'
    : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
  const topTheme = $('topThemeToggle');
  if (topTheme) {
    topTheme.querySelector('.theme-icon-slot').textContent = t === 'dark' ? '☀️' : '🌙';
  }
}

// ---- Color ----
function setColor(c) {
  color = c;
  document.documentElement.style.setProperty('--accent', c);
  document.documentElement.style.setProperty('--accent-soft', hexRgba(c, 0.14));
  $('customColor').value = c;
  document.querySelectorAll('.swatch').forEach(s =>
    s.classList.toggle('active', s.dataset.color?.toLowerCase() === c.toLowerCase()));
}

// ---- Logo ----
function setLogo(url) {
  logoUrl = url;
  const img = $('logoPreviewThumb');
  const ph  = $('logoPlaceholder');
  if (url) { img.src = url; img.hidden = false; ph.style.display = 'none'; }
  else      { img.hidden = true; ph.style.display = ''; }
  renderPreview();
}

// ---- Template ----
function setTemplate(tpl) {
  template = tpl;
  $('invoicePreview').className = `paper tpl-${tpl}`;
  document.querySelectorAll('.tpl-pill').forEach(b =>
    b.classList.toggle('active', b.dataset.tpl === tpl));
}

// ---- Language ----
function setLang(l) {
  lang = l;
  document.documentElement.lang  = l;
  document.documentElement.dir   = l === 'ar' ? 'rtl' : 'ltr';
  $('langLabel').textContent      = I18N[l].langBtn;
  $('themeLabel').textContent     = I18N[l][theme==='dark'?'lightModeBtn':'darkModeBtn'];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.getAttribute('data-i18n');
    if (I18N[l][k]) el.textContent = I18N[l][k];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const k = el.getAttribute('data-i18n-placeholder');
    if (I18N[l][k]) el.placeholder = I18N[l][k];
  });
  const topLang = $('topLangToggle');
  if (topLang) {
    topLang.querySelector('.lang-text-slot').textContent = l === 'ar' ? 'EN' : 'عربي';
  }
  renderItems();
  renderPreview();
}

// ---- Persist ----
function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      shopName: $('shopName').value,
      shopPhone: $('shopPhone').value,
      paymentInfo: $('paymentInfo').value,
      currency: $('currency').value,
      qrUrl: $('qrUrl').value,
      promoNote: $('promoNote').value,
      showPromo: $('showPromo').checked,
      footerNote: $('footerNote').value,
      showStamp: $('showStamp').checked,
      lang, theme, template, color, logoUrl,
    }));
  } catch {}
}
function load() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return;
  try {
    const p = JSON.parse(raw);
    if (p.shopName)    $('shopName').value    = p.shopName;
    if (p.shopPhone)   $('shopPhone').value   = p.shopPhone;
    if (p.paymentInfo) $('paymentInfo').value  = p.paymentInfo;
    if (p.currency)    $('currency').value    = p.currency;
    if (p.qrUrl)       $('qrUrl').value       = p.qrUrl;
    if (p.promoNote)   $('promoNote').value   = p.promoNote;
    if (typeof p.showPromo === 'boolean') $('showPromo').checked = p.showPromo;
    if (p.footerNote)  $('footerNote').value  = p.footerNote;
    if (typeof p.showStamp === 'boolean') $('showStamp').checked = p.showStamp;
    if (p.lang     === 'ar' || p.lang === 'en') lang = p.lang;
    if (p.theme    === 'dark' || p.theme === 'light') theme = p.theme;
    if (['modern','luxury','receipt'].includes(p.template)) template = p.template;
    if (p.color)   color   = p.color;
    if (p.logoUrl) logoUrl = p.logoUrl;
  } catch {}
}

// ---- Render Items Editor ----
function renderItems() {
  const c = $('itemsContainer');
  c.innerHTML = '';
  items.forEach((item, i) => {
    const g = document.createElement('div'); g.className = 'item-group';

    const row = document.createElement('div'); row.className = 'item-row';

    const nm = document.createElement('input'); nm.type='text'; nm.placeholder=I18N[lang].itemPH; nm.value=item.name;
    nm.addEventListener('input', e => { items[i].name=e.target.value; renderPreview(); });

    const qt = document.createElement('input'); qt.type='number'; qt.min='1'; qt.value=item.qty;
    qt.addEventListener('input', e => { items[i].qty=Math.max(0,+e.target.value||0); renderPreview(); });

    const pr = document.createElement('input'); pr.type='number'; pr.min='0'; pr.step='0.5'; pr.value=item.price;
    pr.addEventListener('input', e => { items[i].price=Math.max(0,+e.target.value||0); renderPreview(); });

    const rm = document.createElement('button'); rm.type='button'; rm.className='remove-btn'; rm.textContent='×';
    rm.addEventListener('click', () => {
      if (items.length===1) items[0]={name:'',note:'',qty:1,price:0};
      else items.splice(i,1);
      renderItems(); renderPreview();
    });

    const nt = document.createElement('input'); nt.type='text'; nt.className='item-note-input';
    nt.placeholder=I18N[lang].itemNotePH; nt.value=item.note||'';
    nt.addEventListener('input', e => { items[i].note=e.target.value; renderPreview(); });

    row.append(nm, qt, pr, rm);
    g.append(row, nt);
    c.appendChild(g);
  });
}

// ---- Render Invoice Preview ----
function renderPreview() {
  const cur = $('currency').value;
  const d   = I18N[lang];

  $('prevShopName').textContent    = $('shopName').value.trim() || d.defaultShopName;
  $('prevShopPhone').textContent   = $('shopPhone').value.trim();
  $('prevPaymentInfo').textContent = $('paymentInfo').value.trim();
  $('prevInvoiceNo').textContent   = $('invoiceNo').value.trim() || 'INV-1001';
  $('prevInvoiceDate').textContent = $('invoiceDate').value;
  $('prevCustomerName').textContent    = $('customerName').value.trim() || '—';
  $('prevCustomerAddress').textContent = $('customerAddress').value.trim();
  $('prevFooterNote').textContent      = $('footerNote').value.trim();

  const prevLogo = $('prevLogo');
  if (logoUrl) { prevLogo.src=logoUrl; prevLogo.hidden=false; }
  else { prevLogo.hidden=true; }

  const sv = $('orderStatus').value;
  const sb = $('prevStatusBadge');
  sb.className = `paper-status status-${sv}`;
  sb.textContent = {cod:d.statusCod,unpaid:d.statusUnpaid,paid:d.statusPaid}[sv]||d.statusCod;

  const stamp = $('prevStamp');
  stamp.textContent = {paid:d.stampPaid,cod:d.stampCod,unpaid:d.stampUnpaid}[sv]||d.stampCod;
  stamp.hidden = !$('showStamp').checked;

  const tbody = $('prevItemsBody'); tbody.innerHTML='';
  items.forEach(it => {
    const tr = document.createElement('tr');
    const tdN=document.createElement('td'); tdN.textContent=it.name||'—';
    if (it.note?.trim()) {
      const sp=document.createElement('span'); sp.className='paper-item-note'; sp.textContent=it.note.trim();
      tdN.appendChild(sp);
    }
    const tdQ=document.createElement('td'); tdQ.className='r'; tdQ.textContent=it.qty;
    const tdP=document.createElement('td'); tdP.className='r'; tdP.textContent=fmt(it.price,cur);
    const tdT=document.createElement('td'); tdT.className='r'; tdT.textContent=fmt(it.qty*it.price,cur);
    tr.append(tdN,tdQ,tdP,tdT); tbody.appendChild(tr);
  });

  const {sub,del,disc,grand} = totals();
  $('prevSubtotal').textContent  = fmt(sub,cur);
  $('prevDelivery').textContent  = fmt(del,cur);
  $('prevDiscount').textContent  = `-${fmt(disc,cur)}`;
  $('prevGrandTotal').textContent= fmt(grand,cur);
  $('prevDeliveryRow').style.display  = del>0  ? '' : 'none';
  $('prevDiscountRow').style.display  = disc>0 ? '' : 'none';

  const promoEnabled = $('showPromo').checked;
  const promo = $('promoNote').value.trim();
  $('prevPromoText').textContent = promo;
  $('prevPromoBox').hidden = !promoEnabled || !promo;

  const qrVal = $('qrUrl').value.trim();
  if (qrVal) {
    $('prevQrImg').src = `https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${encodeURIComponent(qrVal)}`;
    $('prevQrBox').hidden = false;
  } else { $('prevQrBox').hidden = true; }
}

// ---- WhatsApp Text ----
function buildWA() {
  const cur = $('currency').value;
  const d   = I18N[lang];
  const isAr = lang==='ar';
  const shop    = $('shopName').value.trim() || d.defaultShopName;
  const inv     = $('invoiceNo').value.trim() || 'INV-1001';
  const customer= $('customerName').value.trim();
  const address = $('customerAddress').value.trim();
  const payment = $('paymentInfo').value.trim();
  const promoEnabled = $('showPromo').checked;
  const promo   = promoEnabled ? $('promoNote').value.trim() : '';
  const sv      = $('orderStatus').value;
  const stTxt   = {cod:d.statusCod,unpaid:d.statusUnpaid,paid:d.statusPaid}[sv];
  const {sub,del,disc,grand} = totals();

  let paymentFormatted = null;
  if (payment) {
    paymentFormatted = isAr ? `💳 الدفع عبر CliQ: ${payment}` : `💳 Payment (CliQ Alias): ${payment}`;
  }

  return [
    `🧾 *${shop}*`,
    `${isAr ? 'فاتورة رقم' : 'Invoice #'}: ${inv}`,
    customer ? `${isAr ? '👤 العميل' : '👤 Customer'}: ${customer}` : null,
    address ? `${isAr ? '📍 العنوان' : '📍 Delivery'}: ${address}` : null,
    `${isAr ? '📌 حالة الدفع' : '📌 Payment Status'}: ${stTxt}`,
    '------------------------------',
    ...items.filter(i=>i.name.trim()||i.price>0).map(i => {
      const nt = i.note?.trim() ? ` (${i.note.trim()})` : '';
      return `▫️ ${i.name||'Item'}${nt} × ${i.qty} = ${fmt(i.qty*i.price,cur)}`;
    }),
    '------------------------------',
    `${isAr ? 'المجموع الفرعي' : 'Subtotal'}: ${fmt(sub,cur)}`,
    del>0  ? `${isAr ? 'رسوم التوصيل' : 'Delivery Fee'}: ${fmt(del,cur)}` : null,
    disc>0 ? `${isAr ? 'الخصم' : 'Discount'}: -${fmt(disc,cur)}` : null,
    `💰 *${isAr ? 'الإجمالي المستحق' : 'Total Due'}: ${fmt(grand,cur)}*`,
    paymentFormatted ? `\n${paymentFormatted}` : null,
    promo ? `\n🎁 ${isAr ? 'عرض خاص' : 'Special Offer'}: ${promo}` : null,
  ].filter(Boolean).join('\n');
}

// ---- Init ----
function init() {
  $('invoiceDate').value = new Date().toISOString().slice(0,10);
  $('invoiceNo').value   = `INV-${Math.floor(1000+Math.random()*9000)}`;

  load();
  setTheme(theme);
  setColor(color);
  setTemplate(template);
  setLogo(logoUrl);
  setLang(lang);
  renderItems();
  renderPreview();

  // watch inputs
  ['shopName','shopPhone','paymentInfo','currency','invoiceNo','invoiceDate',
   'orderStatus','customerName','customerAddress','deliveryFee','discount',
   'qrUrl','promoNote','footerNote'].forEach(id => {
    $(id).addEventListener('input', () => { save(); renderPreview(); });
  });
  $('showStamp').addEventListener('change', () => { save(); renderPreview(); });
  $('showPromo').addEventListener('change', () => { save(); renderPreview(); });

  // template
  document.querySelectorAll('.tpl-pill').forEach(b =>
    b.addEventListener('click', () => { setTemplate(b.dataset.tpl); save(); }));

  // colors
  document.querySelectorAll('.swatch').forEach(b =>
    b.addEventListener('click', () => { setColor(b.dataset.color); save(); renderPreview(); }));
  $('customColor').addEventListener('input', e => { setColor(e.target.value); save(); renderPreview(); });

  // logo
  $('logoInput').addEventListener('change', e => {
    const f = e.target.files?.[0]; if(!f) return;
    const r = new FileReader();
    r.onload = () => { setLogo(r.result); save(); };
    r.readAsDataURL(f);
  });

  // add / new / clear
  $('addItemBtn').addEventListener('click', () => {
    items.push({name:'',note:'',qty:1,price:0});
    renderItems(); renderPreview();
  });
  $('newInvoiceBtn').addEventListener('click', () => {
    $('invoiceNo').value = `INV-${Math.floor(1000+Math.random()*9000)}`;
    $('customerName').value=$('customerAddress').value='';
    $('deliveryFee').value=$('discount').value=0;
    items=[{name:'',note:'',qty:1,price:0}];
    renderItems(); renderPreview();
  });
  $('navNew').addEventListener('click', () => $('newInvoiceBtn').click());
  $('navClear').addEventListener('click', () => {
    if (!confirm('Clear all fields?')) return;
    ['shopName','shopPhone','paymentInfo','qrUrl','promoNote','footerNote',
     'customerName','customerAddress'].forEach(id => $(id).value='');
    $('deliveryFee').value=$('discount').value=0;
    setLogo('');
    items=[{name:'',note:'',qty:1,price:0}];
    renderItems(); renderPreview(); save();
  });

  // theme / lang
  $('themeToggle').addEventListener('click', () => { setTheme(theme==='dark'?'light':'dark'); save(); });
  $('langToggle').addEventListener('click', () => { setLang(lang==='en'?'ar':'en'); save(); });
  const topTheme = $('topThemeToggle');
  if (topTheme) topTheme.addEventListener('click', () => { setTheme(theme==='dark'?'light':'dark'); save(); });
  const topLang = $('topLangToggle');
  if (topLang) topLang.addEventListener('click', () => { setLang(lang==='en'?'ar':'en'); save(); });

  // print / whatsapp
  $('printBtn').addEventListener('click', () => window.print());
  $('copyWhatsappBtn').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(buildWA()); toast(I18N[lang].copiedToast); }
    catch { alert(buildWA()); }
  });
}

init();
