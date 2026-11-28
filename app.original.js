// Translations for English & Arabic
const I18N = {
  en: {
    appTitle: 'FatoraKit',
    appSubtitle: '1-Click Invoices & WhatsApp Order Summaries',
    copyWhatsapp: 'Copy WhatsApp Summary',
    printPdf: 'Save / Print PDF',
    shopDetails: 'Your Shop / Freelance Info',
    autoSaved: 'Auto-saved',
    templateLabel: 'Invoice Style',
    tplModern: 'Modern',
    tplLuxury: 'Luxury',
    tplReceipt: 'Receipt',
    uploadLogo: '+ Upload Logo',
    removeLogo: 'Remove',
    brandColor: 'Brand Color',
    shopNameLabel: 'Shop / Business Name',
    shopPhoneLabel: 'Phone / WhatsApp',
    cliqLabel: 'Payment / CliQ Alias',
    currencyLabel: 'Currency',
    customerOrder: 'Customer & Invoice',
    newInvoice: 'New Invoice',
    invoiceNoLabel: 'Invoice #',
    invoiceDateLabel: 'Date',
    statusLabel: 'Payment Status',
    statusCod: 'Cash on Delivery',
    statusUnpaid: 'Pending / Unpaid',
    statusPaid: 'Paid',
    customerNameLabel: 'Customer Name',
    customerAddressLabel: 'Delivery Area / Notes',
    itemsTitle: 'Items / Services',
    addItem: '+ Add Item',
    deliveryFeeLabel: 'Delivery Fee',
    discountLabel: 'Discount',
    qrUrlLabel: 'QR Link (Instagram / WhatsApp)',
    promoLabel: 'Next-Order Promo (Optional)',
    footerNoteLabel: 'Thank You / Return Policy Note',
    showStampLabel: 'Official Stamp',
    invoiceHeading: 'INVOICE',
    invoiceNoShort: '#',
    dateShort: 'Date:',
    billTo: 'Bill / Deliver To:',
    colItem: 'Item',
    colQty: 'Qty',
    colPrice: 'Price',
    colTotal: 'Total',
    subtotal: 'Subtotal',
    grandTotal: 'Total Due',
    promoTag: 'SPECIAL OFFER',
    scanQr: 'Scan to follow / message',
    defaultShopName: 'Your Shop Name',
    itemPlaceholder: 'Product or service name',
    itemNotePlaceholder: 'Optional variant (e.g. Size: M • Black)',
    copiedToast: 'WhatsApp summary copied!',
    langButton: 'العربية',
    darkBtn: '🌙 Dark',
    lightBtn: '☀️ Light',
    stampPaid: 'PAID',
    stampCod: 'CASH ON DELIVERY',
    stampUnpaid: 'PENDING',
  },
  ar: {
    appTitle: 'فاتورة كيت',
    appSubtitle: 'فواتير سريعة وملخص طلبات واتساب بضغطة زر',
    copyWhatsapp: 'نسخ ملخص واتساب',
    printPdf: 'حفظ / طباعة PDF',
    shopDetails: 'بيانات المتجر / العمل الحر',
    autoSaved: 'حفظ تلقائي',
    templateLabel: 'تصميم الفاتورة',
    tplModern: 'عصري',
    tplLuxury: 'فاخر',
    tplReceipt: 'إيصال',
    uploadLogo: '+ رفع الشعار',
    removeLogo: 'حذف',
    brandColor: 'لون المتجر',
    shopNameLabel: 'اسم المتجر / النشاط',
    shopPhoneLabel: 'رقم الهاتف / واتساب',
    cliqLabel: 'الدفع / اسم CliQ',
    currencyLabel: 'العملة',
    customerOrder: 'بيانات العميل والفاتورة',
    newInvoice: 'فاتورة جديدة',
    invoiceNoLabel: 'رقم الفاتورة',
    invoiceDateLabel: 'التاريخ',
    statusLabel: 'حالة الدفع',
    statusCod: 'الدفع عند الاستلام',
    statusUnpaid: 'بانتظار الدفع',
    statusPaid: 'مدفوع',
    customerNameLabel: 'اسم العميل',
    customerAddressLabel: 'منطقة التوصيل / ملاحظات',
    itemsTitle: 'المنتجات / الخدمات',
    addItem: '+ إضافة منتج',
    deliveryFeeLabel: 'رسوم التوصيل',
    discountLabel: 'الخصم',
    qrUrlLabel: 'رابط QR (إنستغرام / واتساب)',
    promoLabel: 'عرض للطلب القادم (اختياري)',
    footerNoteLabel: 'رسالة شكر / سياسة الاستبدال',
    showStampLabel: 'ختم رسمي',
    invoiceHeading: 'فاتورة',
    invoiceNoShort: 'رقم:',
    dateShort: 'التاريخ:',
    billTo: 'إلى العميل:',
    colItem: 'الصنف',
    colQty: 'الكمية',
    colPrice: 'السعر',
    colTotal: 'المجموع',
    subtotal: 'المجموع الفرعي',
    grandTotal: 'الإجمالي المستحق',
    promoTag: 'عرض خاص',
    scanQr: 'امسح للتواصل / المتابعة',
    defaultShopName: 'اسم متجرك',
    itemPlaceholder: 'اسم المنتج أو الخدمة',
    itemNotePlaceholder: 'تفاصيل اختيارية (مثال: قياس M • أسود)',
    copiedToast: 'تم نسخ ملخص الطلب للواتساب!',
    langButton: 'English',
    darkBtn: '🌙 داكن',
    lightBtn: '☀️ فاتح',
    stampPaid: 'مدفوع',
    stampCod: 'الدفع عند الاستلام',
    stampUnpaid: 'معلّق',
  },
};

const STORAGE_KEY = 'fatorakit_profile_v3';

// App state
let currentLang = 'en';
let currentTheme = 'light';
let currentTemplate = 'modern';
let brandColor = '#2563eb';
let logoDataUrl = '';
let items = [{ name: 'Custom Hoodie', note: 'Size: L • Black', qty: 1, price: 18 }];

const el = (id) => document.getElementById(id);

function formatMoney(amount, currency) {
  const num = Number(amount || 0).toFixed(2);
  return `${num} ${currency}`;
}

function showToast(message) {
  const toast = el('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2200);
}

function hexToRgba(hex, alpha) {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16) || 37;
  const g = parseInt(clean.slice(2, 4), 16) || 99;
  const b = parseInt(clean.slice(4, 6), 16) || 235;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function applyTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  const dict = I18N[currentLang];
  el('themeToggle').textContent = theme === 'dark' ? dict.lightBtn : dict.darkBtn;
}

function applyTemplate(tpl) {
  currentTemplate = tpl;
  const card = el('invoicePreview');
  card.classList.remove('tpl-modern', 'tpl-luxury', 'tpl-receipt');
  card.classList.add(`tpl-${tpl}`);

  document.querySelectorAll('.tpl-pill').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tpl === tpl);
  });
}

function applyBrandColor(color) {
  brandColor = color;
  document.documentElement.style.setProperty('--brand-accent', color);
  document.documentElement.style.setProperty('--brand-soft', hexToRgba(color, 0.1));
  el('customColor').value = color;

  document.querySelectorAll('.swatch').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.color.toLowerCase() === color.toLowerCase());
  });
}

function applyLogo(dataUrl) {
  logoDataUrl = dataUrl;
  const img = el('prevLogo');
  const removeBtn = el('removeLogoBtn');
  if (dataUrl) {
    img.src = dataUrl;
    img.hidden = false;
    removeBtn.hidden = false;
  } else {
    img.src = '';
    img.hidden = true;
    removeBtn.hidden = true;
  }
}

function saveShopProfile() {
  const profile = {
    shopName: el('shopName').value,
    shopPhone: el('shopPhone').value,
    paymentInfo: el('paymentInfo').value,
    currency: el('currency').value,
    qrUrl: el('qrUrl').value,
    promoNote: el('promoNote').value,
    footerNote: el('footerNote').value,
    showStamp: el('showStamp').checked,
    lang: currentLang,
    theme: currentTheme,
    template: currentTemplate,
    brandColor,
    logoDataUrl,
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage quota errors
  }
}

function loadShopProfile() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return;
  try {
    const p = JSON.parse(raw);
    if (p.shopName) el('shopName').value = p.shopName;
    if (p.shopPhone) el('shopPhone').value = p.shopPhone;
    if (p.paymentInfo) el('paymentInfo').value = p.paymentInfo;
    if (p.currency) el('currency').value = p.currency;
    if (p.qrUrl) el('qrUrl').value = p.qrUrl;
    if (p.promoNote) el('promoNote').value = p.promoNote;
    if (p.footerNote) el('footerNote').value = p.footerNote;
    if (typeof p.showStamp === 'boolean') el('showStamp').checked = p.showStamp;
    if (p.lang === 'ar' || p.lang === 'en') currentLang = p.lang;
    if (p.theme === 'dark' || p.theme === 'light') currentTheme = p.theme;
    if (['modern', 'luxury', 'receipt'].includes(p.template)) currentTemplate = p.template;
    if (p.brandColor) brandColor = p.brandColor;
    if (p.logoDataUrl) logoDataUrl = p.logoDataUrl;
  } catch {
    // Ignore invalid storage data
  }
}

function applyTranslations() {
  const dict = I18N[currentLang];
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  el('langToggle').textContent = dict.langButton;
  el('themeToggle').textContent = currentTheme === 'dark' ? dict.lightBtn : dict.darkBtn;

  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.getAttribute('data-i18n');
    if (dict[key]) node.textContent = dict[key];
  });
}

function renderItemInputs() {
  const container = el('itemsContainer');
  container.innerHTML = '';
  const dict = I18N[currentLang];

  items.forEach((item, index) => {
    const group = document.createElement('div');
    group.className = 'item-group';

    const row = document.createElement('div');
    row.className = 'item-row';

    const nameInput = document.createElement('input');
    nameInput.type = 'text';
    nameInput.placeholder = dict.itemPlaceholder;
    nameInput.value = item.name;
    nameInput.addEventListener('input', (e) => {
      items[index].name = e.target.value;
      renderPreview();
    });

    const qtyInput = document.createElement('input');
    qtyInput.type = 'number';
    qtyInput.min = '1';
    qtyInput.value = item.qty;
    qtyInput.addEventListener('input', (e) => {
      items[index].qty = Math.max(0, Number(e.target.value) || 0);
      renderPreview();
    });

    const priceInput = document.createElement('input');
    priceInput.type = 'number';
    priceInput.min = '0';
    priceInput.step = '0.5';
    priceInput.value = item.price;
    priceInput.addEventListener('input', (e) => {
      items[index].price = Math.max(0, Number(e.target.value) || 0);
      renderPreview();
    });

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'remove-btn';
    removeBtn.textContent = '×';
    removeBtn.title = 'Remove';
    removeBtn.addEventListener('click', () => {
      if (items.length === 1) {
        items[0] = { name: '', note: '', qty: 1, price: 0 };
      } else {
        items.splice(index, 1);
      }
      renderItemInputs();
      renderPreview();
    });

    const noteInput = document.createElement('input');
    noteInput.type = 'text';
    noteInput.className = 'item-note-input';
    noteInput.placeholder = dict.itemNotePlaceholder;
    noteInput.value = item.note || '';
    noteInput.addEventListener('input', (e) => {
      items[index].note = e.target.value;
      renderPreview();
    });

    row.append(nameInput, qtyInput, priceInput, removeBtn);
    group.append(row, noteInput);
    container.appendChild(group);
  });
}

function calculateTotals() {
  const subtotal = items.reduce((sum, item) => sum + item.qty * item.price, 0);
  const delivery = Math.max(0, Number(el('deliveryFee').value) || 0);
  const discount = Math.max(0, Number(el('discount').value) || 0);
  const grandTotal = Math.max(0, subtotal + delivery - discount);
  return { subtotal, delivery, discount, grandTotal };
}

function renderPreview() {
  const currency = el('currency').value;
  const dict = I18N[currentLang];

  el('prevShopName').textContent = el('shopName').value.trim() || dict.defaultShopName;
  el('prevShopPhone').textContent = el('shopPhone').value.trim();
  el('prevPaymentInfo').textContent = el('paymentInfo').value.trim();

  el('prevInvoiceNo').textContent = el('invoiceNo').value.trim() || 'INV-1001';
  el('prevInvoiceDate').textContent = el('invoiceDate').value;
  el('prevCustomerName').textContent = el('customerName').value.trim() || '—';
  el('prevCustomerAddress').textContent = el('customerAddress').value.trim();
  el('prevFooterNote').textContent = el('footerNote').value.trim();

  const statusVal = el('orderStatus').value;
  const statusBadge = el('prevStatusBadge');
  statusBadge.className = `status-badge status-${statusVal}`;
  const statusMap = {
    cod: dict.statusCod,
    unpaid: dict.statusUnpaid,
    paid: dict.statusPaid,
  };
  statusBadge.textContent = statusMap[statusVal] || dict.statusCod;

  // Stamp
  const stampEl = el('prevStamp');
  const stampMap = {
    paid: dict.stampPaid,
    cod: dict.stampCod,
    unpaid: dict.stampUnpaid,
  };
  stampEl.textContent = stampMap[statusVal] || dict.stampCod;
  stampEl.hidden = !el('showStamp').checked;

  // Promo box
  const promoVal = el('promoNote').value.trim();
  el('prevPromoText').textContent = promoVal;
  el('prevPromoBox').hidden = !promoVal;

  // QR Code
  const qrVal = el('qrUrl').value.trim();
  const qrBox = el('prevQrBox');
  const qrImg = el('prevQrImg');
  if (qrVal) {
    qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${encodeURIComponent(qrVal)}`;
    qrBox.hidden = false;
  } else {
    qrImg.src = '';
    qrBox.hidden = true;
  }

  // Items table
  const tbody = el('prevItemsBody');
  tbody.innerHTML = '';
  items.forEach((item) => {
    const tr = document.createElement('tr');
    const lineTotal = item.qty * item.price;

    const tdName = document.createElement('td');
    tdName.textContent = item.name || '—';
    if (item.note && item.note.trim()) {
      const sub = document.createElement('span');
      sub.className = 'item-subnote';
      sub.textContent = item.note.trim();
      tdName.appendChild(sub);
    }

    const tdQty = document.createElement('td');
    tdQty.className = 'num';
    tdQty.textContent = item.qty;

    const tdPrice = document.createElement('td');
    tdPrice.className = 'num';
    tdPrice.textContent = formatMoney(item.price, currency);

    const tdTotal = document.createElement('td');
    tdTotal.className = 'num';
    tdTotal.textContent = formatMoney(lineTotal, currency);

    tr.append(tdName, tdQty, tdPrice, tdTotal);
    tbody.appendChild(tr);
  });

  const { subtotal, delivery, discount, grandTotal } = calculateTotals();
  el('prevSubtotal').textContent = formatMoney(subtotal, currency);
  el('prevDelivery').textContent = formatMoney(delivery, currency);
  el('prevDiscount').textContent = `-${formatMoney(discount, currency)}`;
  el('prevGrandTotal').textContent = formatMoney(grandTotal, currency);

  el('prevDeliveryRow').style.display = delivery > 0 ? 'flex' : 'none';
  el('prevDiscountRow').style.display = discount > 0 ? 'flex' : 'none';
}

function buildWhatsappSummary() {
  const currency = el('currency').value;
  const dict = I18N[currentLang];
  const shop = el('shopName').value.trim() || dict.defaultShopName;
  const inv = el('invoiceNo').value.trim() || 'INV-1001';
  const customer = el('customerName').value.trim();
  const payment = el('paymentInfo').value.trim();
  const promo = el('promoNote').value.trim();
  const statusVal = el('orderStatus').value;
  const statusText = { cod: dict.statusCod, unpaid: dict.statusUnpaid, paid: dict.statusPaid }[statusVal];
  const { subtotal, delivery, discount, grandTotal } = calculateTotals();

  const isAr = currentLang === 'ar';
  const lines = [
    `*${shop}* — ${isAr ? 'ملخص الطلب' : 'Order Summary'} (${inv})`,
    customer ? `${isAr ? 'العميل' : 'Customer'}: ${customer}` : null,
    `${isAr ? 'الحالة' : 'Status'}: ${statusText}`,
    '---',
    ...items
      .filter((i) => i.name.trim() || i.price > 0)
      .map((i) => {
        const noteStr = i.note && i.note.trim() ? ` (${i.note.trim()})` : '';
        return `• ${i.name || 'Item'}${noteStr} × ${i.qty} = ${formatMoney(i.qty * i.price, currency)}`;
      }),
    '---',
    `${isAr ? 'المجموع الفرعي' : 'Subtotal'}: ${formatMoney(subtotal, currency)}`,
    delivery > 0 ? `${isAr ? 'التوصيل' : 'Delivery'}: ${formatMoney(delivery, currency)}` : null,
    discount > 0 ? `${isAr ? 'الخصم' : 'Discount'}: -${formatMoney(discount, currency)}` : null,
    `*${isAr ? 'الإجمالي' : 'Total'}: ${formatMoney(grandTotal, currency)}*`,
    payment ? `\n${payment}` : null,
    promo ? `\n🎁 ${promo}` : null,
  ].filter(Boolean);

  return lines.join('\n');
}

function init() {
  el('invoiceDate').value = new Date().toISOString().slice(0, 10);
  el('invoiceNo').value = `INV-${Math.floor(1000 + Math.random() * 9000)}`;

  loadShopProfile();
  applyTheme(currentTheme);
  applyTemplate(currentTemplate);
  applyBrandColor(brandColor);
  applyLogo(logoDataUrl);
  applyTranslations();
  renderItemInputs();
  renderPreview();

  const watchedIds = [
    'shopName',
    'shopPhone',
    'paymentInfo',
    'currency',
    'invoiceNo',
    'invoiceDate',
    'orderStatus',
    'customerName',
    'customerAddress',
    'deliveryFee',
    'discount',
    'qrUrl',
    'promoNote',
    'footerNote',
    'showStamp',
  ];

  watchedIds.forEach((id) => {
    const eventName = id === 'showStamp' ? 'change' : 'input';
    el(id).addEventListener(eventName, () => {
      saveShopProfile();
      renderPreview();
    });
  });

  document.querySelectorAll('.tpl-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyTemplate(btn.dataset.tpl);
      saveShopProfile();
    });
  });

  document.querySelectorAll('.swatch').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyBrandColor(btn.dataset.color);
      saveShopProfile();
    });
  });

  el('customColor').addEventListener('input', (e) => {
    applyBrandColor(e.target.value);
    saveShopProfile();
  });

  el('logoInput').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      applyLogo(reader.result);
      saveShopProfile();
    };
    reader.readAsDataURL(file);
  });

  el('removeLogoBtn').addEventListener('click', () => {
    el('logoInput').value = '';
    applyLogo('');
    saveShopProfile();
  });

  el('addItemBtn').addEventListener('click', () => {
    items.push({ name: '', note: '', qty: 1, price: 0 });
    renderItemInputs();
    renderPreview();
  });

  el('newInvoiceBtn').addEventListener('click', () => {
    el('invoiceNo').value = `INV-${Math.floor(1000 + Math.random() * 9000)}`;
    el('customerName').value = '';
    el('customerAddress').value = '';
    el('deliveryFee').value = 0;
    el('discount').value = 0;
    items = [{ name: '', note: '', qty: 1, price: 0 }];
    renderItemInputs();
    renderPreview();
  });

  el('themeToggle').addEventListener('click', () => {
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
    saveShopProfile();
  });

  el('langToggle').addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    saveShopProfile();
    applyTranslations();
    renderItemInputs();
    renderPreview();
  });

  el('printBtn').addEventListener('click', () => window.print());

  el('copyWhatsappBtn').addEventListener('click', async () => {
    const text = buildWhatsappSummary();
    try {
      await navigator.clipboard.writeText(text);
      showToast(I18N[currentLang].copiedToast);
    } catch {
      alert(text);
    }
  });
}

init();
