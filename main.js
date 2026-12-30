/*
  ============================================
  main.js — سكريبت الصفحة الرئيسية
  ============================================
  مسؤول عن:
  1) عرض الأصناف المميزة في قسم "الأكثر طلباً"
  2) تحديث عدد السلة في النافبار
*/

// ننتظر لحد ما الصفحة تحمل بالكامل
document.addEventListener('DOMContentLoaded', () => {

  renderFeatured();
  // نعرض الأصناف المميزة

  updateCartUI();
  // نحدث السلة

});

// ============================================
// دالة عرض الأصناف المميزة
// ============================================

function renderFeatured() {

  const grid = document.getElementById('featuredGrid');
  // نجيب العنصر اللي هنحط فيه الأصناف

  if (!grid) return;
  // لو مش موجود نخرج

  // نفلتر الأصناف اللي فيها featured: true وناخد أول 4 بس
  const featured = PRODUCTS.filter(p => p.featured).slice(0, 4);

  // نبني الـ HTML لكل صنف
  grid.innerHTML = featured.map(p => `

    <div class="product-card" onclick="openProduct('${p.id}')">
    <!-- الكارت كامل قابل للضغط -->

      <img class="product-img" src="${p.img}" alt="${p.name}" loading="lazy">
      <!-- صورة الصنف -->

      <div class="product-body">

        <h3 class="product-name">${p.name}</h3>
        <!-- اسم الصنف -->

        <p class="product-desc">${p.desc}</p>
        <!-- وصف الصنف -->

        <div class="product-bottom">

          <span class="product-price">${p.price} ج</span>
          <!-- السعر -->

          <button class="add-btn" onclick="event.stopPropagation(); addToCart('${p.id}', 1)">+</button>
          <!-- زرار الإضافة (stopPropagation = يمنع فتح تفاصيل الصنف) -->

        </div>

      </div>

    </div>

  `).join('');
}

// ============================================
// دالة فتح تفاصيل الصنف
// ============================================

function openProduct(id) {

  // نلاقي الصنف
  const p = PRODUCTS.find(x => x.id === id);

  if (!p) return;

  // نضيفه للسلة على طول (للتبسيط)
  addToCart(id, 1);

}