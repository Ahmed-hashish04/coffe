/*
  ============================================
  menu.js — سكريبت صفحة المنيو
  ============================================
  مسؤول عن:
  1) عرض التبويبات (الفئات)
  2) عرض الأصناف
  3) البحث الفوري
  4) الفلترة حسب الفئة
*/

let currentCategory = 'all';
// الفئة الحالية

let currentSearch = '';
// نص البحث الحالي

// ============================================
// أول ما الصفحة تحمل
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  renderTabs();
  // نعرض التبويبات

  renderMenu();
  // نعرض الأصناف

  // البحث الفوري
  document.getElementById('searchInput')?.addEventListener('input', (e) => {

    currentSearch = e.target.value.trim().toLowerCase();
    // نخزن نص البحث

    renderMenu();
    // نعيد العرض

  });

});

// ============================================
// عرض التبويبات (الفئات)
// ============================================

function renderTabs() {

  const tabsEl = document.getElementById('menuTabs');
  // العنصر اللي هنحط فيه التبويبات

  if (!tabsEl) return;

  // نلف على كل الفئات
  tabsEl.innerHTML = Object.entries(CATEGORIES).map(([key, label]) => `

    <button class="tab ${key === 'all' ? 'active' : ''}" onclick="filterCategory('${key}', this)">
      ${label}
    </button>

  `).join('');

}

// ============================================
// الفلترة حسب الفئة
// ============================================

function filterCategory(cat, btn) {

  currentCategory = cat;
  // نخزن الفئة

  // نشيل active من كل التبويبات
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));

  btn.classList.add('active');
  // نضيف active للتبويب اللي اتضغط

  renderMenu();
  // نعيد العرض

}

// ============================================
// عرض الأصناف
// ============================================

function renderMenu() {

  const grid = document.getElementById('menuGrid');
  // شبكة الأصناف

  const noResults = document.getElementById('noResults');
  // رسالة مفيش نتائج

  if (!grid) return;

  let list = PRODUCTS;
  // نبدأ بكل الأصناف

  // فلترة حسب الفئة
  if (currentCategory !== 'all') {
    list = list.filter(p => p.category === currentCategory);
  }

  // فلترة حسب البحث
  if (currentSearch) {
    list = list.filter(p =>
      p.name.toLowerCase().includes(currentSearch) ||
      p.desc.toLowerCase().includes(currentSearch)
    );
  }

  // لو مفيش نتائج
  if (list.length === 0) {

    grid.innerHTML = '';
    if (noResults) noResults.style.display = 'block';
    return;

  }

  if (noResults) noResults.style.display = 'none';

  // عرض الأصناف
  grid.innerHTML = list.map(p => `

    <div class="product-card">

      <img class="product-img" src="${p.img}" alt="${p.name}" loading="lazy">
      <!-- صورة الصنف -->

      <div class="product-body">

        <h3 class="product-name">${p.name}</h3>
        <!-- الاسم -->

        <p class="product-desc">${p.desc}</p>
        <!-- الوصف -->

        <div class="product-bottom">

          <span class="product-price">${p.price} ج</span>
          <!-- السعر -->

          <button class="add-btn" onclick="addToCart('${p.id}', 1)">+</button>
          <!-- زرار الإضافة -->

        </div>

      </div>

    </div>

  `).join('');

}

// ============================================
// فتح/غلق سلة الموبايل
// ============================================

function openMobileCart() {

  document.getElementById('mobileCartSheet')?.classList.add('open');

}

function closeMobileCart() {

  document.getElementById('mobileCartSheet')?.classList.remove('open');

}