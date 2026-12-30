/*
  ============================================
  checkout.js — سكريبت تأكيد الأوردر
  ============================================
  مسؤول عن:
  1) عرض ملخص السلة
  2) إخفاء/إظهار حقل العنوان
  3) حفظ الأوردر في Firebase
  4) إرسال الأوردر على واتساب
*/

// ============================================
// أول ما الصفحة تحمل
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  renderCheckout();
  // نعرض الملخص

  // إظهار/إخفاء حقل العنوان حسب نوع الأوردر
  document.getElementById('orderType')?.addEventListener('change', (e) => {

    const addressField = document.getElementById('addressField');
    // حقل العنوان

    if (addressField) {

      addressField.style.display = e.target.value === 'pickup' ? 'none' : 'block';
      // لو "استلام" نخفيه، لو "توصيل" نظهره

    }

  });

});

// ============================================
// عرض ملخص السلة
// ============================================

function renderCheckout() {

  const itemsEl = document.getElementById('checkoutItems');
  // مكان الأصناف

  if (!itemsEl) return;

  // لو السلة فاضية
  if (typeof CART === 'undefined' || CART.length === 0) {

    itemsEl.innerHTML = '<p class="cart-empty">السلة فاضية — ارجع للمنيو واختار حاجة</p>';

    return;

  }

  // نعرض الأصناف
  itemsEl.innerHTML = CART.map(item => `

    <div class="summary-item">

      <span>${item.name} × ${item.qty}</span>
      <!-- الاسم × الكمية -->

      <span>${item.price * item.qty} ج</span>
      <!-- السعر الكلي -->

    </div>

  `).join('');

  // نحدث الإجمالي
  document.getElementById('checkoutTotal').textContent = calculateTotal() + ' ج';

}

// ============================================
// تأكيد الأوردر (async عشان Firebase)
// ============================================

async function submitOrder() {

  // ===== قراءة البيانات من الفورم =====

  const name = document.getElementById('custName')?.value.trim();
  // الاسم

  const phone = document.getElementById('custPhone')?.value.trim();
  // التليفون

  const type = document.getElementById('orderType')?.value;
  // نوع الأوردر (توصيل / استلام)

  const address = document.getElementById('custAddress')?.value.trim();
  // العنوان

  const notes = document.getElementById('custNotes')?.value.trim();
  // الملاحظات

  // ===== التحقق من البيانات =====

  if (!name) { alert('اكتب اسمك'); return; }
  // لازم اسم

  if (!phone) { alert('اكتب رقم تليفونك'); return; }
  // لازم تليفون

  if (type === 'delivery' && !address) { alert('اكتب عنوانك'); return; }
  // لو توصيل لازم عنوان

  if (typeof CART === 'undefined' || CART.length === 0) { alert('السلة فاضية'); return; }
  // لازم فيه أصناف

  // ===== تجهيز بيانات الأوردر =====

  const orderData = {

    name: name,
    // الاسم

    phone: phone,
    // التليفون

    type: type,
    // النوع (توصيل / استلام)

    address: type === 'delivery' ? address : '',
    // العنوان (لو توصيل بس)

    notes: notes,
    // الملاحظات

    items: CART.map(i => ({
      name: i.name,
      qty: i.qty,
      price: i.price
    })),
    // الأصناف

    total: calculateTotal()
    // الإجمالي

  };

  // ===== حفظ الأوردر في Firebase =====

  if (typeof saveOrderToFirebase === 'function') {

    const orderId = await saveOrderToFirebase(orderData);
    // نحفظ الأوردر في Firestore

    if (orderId) {

      console.log('✅ الأوردر اتحفظ في Firebase برقم:', orderId);

    } else {

      console.warn('⚠️ الأوردر محصلش في Firebase، بس هيروح واتساب');

    }

  }

  // ===== بناء رسالة الواتساب =====

  let msg = '🛒 *أوردر جديد من Coffee Wizard*\n\n';
  // بداية الرسالة

  msg += `👤 الاسم: ${name}\n`;
  // الاسم

  msg += `📞 التليفون: ${phone}\n`;
  // التليفون

  msg += `📦 النوع: ${type === 'delivery' ? 'توصيل' : 'استلام'}\n`;
  // النوع

  if (type === 'delivery') msg += `📍 العنوان: ${address}\n`;
  // العنوان (لو توصيل)

  if (notes) msg += `📝 ملاحظات: ${notes}\n`;
  // الملاحظات

  msg += '\n*الأصناف:*\n';
  // عنوان الأصناف

  // نلف على كل صنف ونضيفه للرسالة
  CART.forEach(item => {

    msg += `• ${item.name} × ${item.qty} = ${item.price * item.qty} ج\n`;

  });

  msg += `\n💰 *الإجمالي: ${calculateTotal()} ج*`;
  // الإجمالي

  // ===== رقم واتساب الكافيه =====

  const whatsappNumber = '201080937338';
  // رقم الواتساب (بصيغة دولية: 20 = مصر)

  // ===== فتح واتساب =====

  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;
  // لينك واتساب مع الرسالة (encodeURIComponent عشان العربي يظهر صح)

  window.open(url, '_blank');
  // نفتح واتساب في تاب جديد

  // ===== تفضية السلة =====

  CART = [];
  // نفضي المصفوفة

  saveCart();
  // نحفظ التفضية

  updateCartUI();
  // نحدث الواجهة

  // ===== رسالة نجاح =====

  alert('✅ تم إرسال الأوردر — شكراً ليك!');

  // ===== رجوع للصفحة الرئيسية =====

  setTimeout(() => {

    window.location.href = 'index.html';

  }, 2000);

}