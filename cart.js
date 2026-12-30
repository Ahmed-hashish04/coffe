/*
  ============================================
  cart.js — السلة
  ============================================
  مسؤول عن: إضافة/حذف/تعديل/حساب/حفظ السلة
*/

// مصفوفة السلة
let CART = [];

// ============================================
// تحميل السلة عند بدء الصفحة
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  const saved = localStorage.getItem('cw_cart');
  // نجيب السلة المحفوظة

  if (saved) CART = JSON.parse(saved);
  // لو موجودة نستخدمها

  updateCartUI();
  // نحدث الواجهة

});

// ============================================
// حفظ السلة في LocalStorage
// ============================================

function saveCart() {
  localStorage.setItem('cw_cart', JSON.stringify(CART));
}

// ============================================
// فتح/غلق السلة (للموبايل)
// ============================================

function openCart() {

  document.getElementById('cartSidebar')?.classList.add('open');
  // نفتح السلة

  document.getElementById('cartOverlay')?.classList.add('open');
  // نفتح الطبقة الغامقة

}

function closeCart() {

  document.getElementById('cartSidebar')?.classList.remove('open');
  // نقفل السلة

  document.getElementById('cartOverlay')?.classList.remove('open');
  // نقفل الطبقة

}

// ============================================
// إضافة صنف للسلة
// ============================================

function addToCart(id, qty = 1) {

  const product = PRODUCTS.find(p => p.id === id);
  // نلاقي الصنف

  if (!product) return;
  // لو مش موجود نخرج

  const existing = CART.find(i => i.id === id);
  // نشوف لو موجود في السلة

  if (existing) {

    existing.qty += qty;
    // لو موجود نزود الكمية

  } else {

    CART.push({
      id: product.id,
      name: product.name,
      price: product.price,
      img: product.img,
      qty: qty
    });
    // لو جديد نضيفه

  }

  saveCart();
  // نحفظ

  updateCartUI();
  // نحدث الواجهة

  showToast('✅ تم إضافة ' + product.name);
  // نظهر إشعار

}

// ============================================
// حذف صنف من السلة
// ============================================

function removeFromCart(id) {

  CART = CART.filter(i => i.id !== id);
  // نشيل الصنف

  saveCart();
  updateCartUI();

}

// ============================================
// تعديل الكمية (+ أو -)
// ============================================

function changeQty(id, delta) {

  const item = CART.find(i => i.id === id);
  // نلاقي الصنف

  if (!item) return;

  item.qty += delta;
  // نعدل الكمية

  if (item.qty <= 0) {

    removeFromCart(id);
    // لو صفر نحذفه

  } else {

    saveCart();
    updateCartUI();

  }

}

// ============================================
// حساب الإجمالي
// ============================================

function calculateTotal() {

  return CART.reduce((sum, i) => sum + (i.price * i.qty), 0);
  // نجمع سعر كل صنف × كميته

}

// ============================================
// تحديث واجهة السلة
// ============================================

function updateCartUI() {
  // 1. تجهيز الأرقام
  const count = CART.reduce((s, i) => s + i.qty, 0);
  const itemsEl = document.getElementById('cartItems');
  const totalEl = document.getElementById('cartTotal');
  const countEl = document.getElementById('cartCount');

  // 2. تجهيز محتوى السلة (HTML) مرة واحدة
  let cartItemsHTML = '';
  if (CART.length === 0) {
      cartItemsHTML = '<p class="cart-empty">لسه مختارش حاجة</p>';
  } else {
      cartItemsHTML = CART.map(item => `
          <div class="cart-item">
              <img src="${item.img}" alt="${item.name}">
              <div class="cart-item-info">
                  <h4>${item.name}</h4>
                  <span class="price">${item.price} ج</span>
                  <div class="cart-item-qty">
                      <button onclick="changeQty('${item.id}', -1)">-</button>
                      <span>${item.qty}</span>
                      <button onclick="changeQty('${item.id}', 1)">+</button>
                  </div>
              </div>
              <button class="cart-item-remove" onclick="removeFromCart('${item.id}')">X</button>
          </div>
      `).join('');
  }

  // 3. تحديث واجهة الكمبيوتر
  if (countEl) countEl.textContent = count;
  if (totalEl) totalEl.textContent = calculateTotal() + ' ج';
  if (itemsEl) itemsEl.innerHTML = cartItemsHTML;

  // 4. تحديث واجهة الموبايل (شريط عرض الطلب والسلة المنبثقة)
  const mobileCountEl = document.getElementById('mobileCartCount');
  const mobileTotalEl = document.getElementById('mobileCartTotal');
  const mobileItemsEl = document.getElementById('mobileCartItems');

  if (mobileCountEl) mobileCountEl.textContent = count;
  if (mobileTotalEl) mobileTotalEl.textContent = calculateTotal() + ' ج';
  
  // هنا بنحط نفس المحتوى في السلة العادية وسلة الموبايل
  if (mobileItemsEl) mobileItemsEl.innerHTML = cartItemsHTML; 
}

  


// ============================================
// إشعار صغير (Toast)
// ============================================

function showToast(msg) {

  const t = document.createElement('div');
  // نعمل عنصر جديد

  t.textContent = msg;
  // نحط الرسالة

  t.style.cssText = `
    position: fixed; bottom: 90px; left: 50%; transform: translateX(-50%);
    background: #d4a24c; color: #1a1208; padding: 12px 24px;
    border-radius: 50px; font-weight: 700; z-index: 999;
    box-shadow: 0 10px 30px rgba(0,0,0,.4);
  `;
  // شكل الإشعار

  document.body.appendChild(t);
  // نضيفه للصفحة

  setTimeout(() => t.remove(), 2000);
  // نشيله بعد ثانيتين

}