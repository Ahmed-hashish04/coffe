/*
  ============================================
  admin.js — سكريبت لوحة التحكم
  ============================================
  مسؤول عن:
  1) تسجيل دخول المدير
  2) تسجيل الخروج
  3) عرض الأوردرات
  4) إدارة المنيو (إضافة/حذف/تعديل)
  5) البحث والفلترة
*/

// ============================================
// متغيرات إدارة المنيو
// ============================================

let adminMenuCache = [];
// نخزن الأصناف

let adminCurrentCategory = 'all';
// الفئة الحالية

let adminCurrentSearch = '';
// نص البحث

// ============================================
// تسجيل الدخول
// ============================================

async function loginAdmin() {

  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;
  const msgEl = document.getElementById('loginMsg');

  if (!email || !password) {
    msgEl.textContent = '❌ املأ كل الحقول';
    return;
  }

  try {

    await auth.signInWithEmailAndPassword(email, password);

    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('adminPanel').style.display = 'block';
    document.getElementById('adminEmail').textContent = email;

    loadOrders();
    loadAdminMenu();

  } catch (e) {

    msgEl.textContent = '❌ الإيميل أو الباسورد غلط';
    console.error(e);

  }

}

// ============================================
// تسجيل الخروج
// ============================================

async function logoutAdmin() {

  await auth.signOut();
  window.location.reload();

}

// ============================================
// التحقق لو المدير مسجل دخول بالفعل
// ============================================

auth.onAuthStateChanged(user => {

  if (user) {

    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('adminPanel').style.display = 'block';
    document.getElementById('adminEmail').textContent = user.email;

    loadOrders();
    loadAdminMenu();

  }

});

// ============================================
// تبديل التبويبات (أوردرات / منيو)
// ============================================

function switchTab(tab, btn) {

  document.querySelectorAll('#adminPanel .tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');

  document.getElementById('ordersTab').style.display = 'none';
  document.getElementById('menuTab').style.display = 'none';
  document.getElementById('settingsTab').style.display = 'none';

  if (tab === 'orders') {
    document.getElementById('ordersTab').style.display = 'block';
  } else if (tab === 'menu') {
    document.getElementById('menuTab').style.display = 'block';
  } else if (tab === 'settings') {
    document.getElementById('settingsTab').style.display = 'block';
    loadSettings();
  }

}
// ============================================
// تحميل الأوردرات
// ============================================

async function loadOrders() {

  const orders = await getAllOrders();
  const listEl = document.getElementById('ordersList');

  document.getElementById('statTotalOrders').textContent = orders.length;

  const newOrders = orders.filter(o => o.status === 'new');
  document.getElementById('statNewOrders').textContent = newOrders.length;

  const totalSales = orders.reduce((sum, o) => sum + (o.total || 0), 0);
  document.getElementById('statTotalSales').textContent = totalSales + ' ج';

  if (orders.length === 0) {

    listEl.innerHTML = '<p class="cart-empty">لسه مفيش أوردرات</p>';
    return;

  }

  listEl.innerHTML = orders.map(order => `

    <div class="order-card">

      <div class="order-head">

        <div>
          <b>#${order.id.slice(-6)}</b>
          <span class="order-status ${order.status}">${statusLabel(order.status)}</span>
        </div>

        <div>${order.total} ج</div>

      </div>

      <div class="order-info">
        <p>👤 ${order.name}</p>
        <p>📞 ${order.phone}</p>
        <p>📦 ${order.type === 'delivery' ? 'توصيل: ' + order.address : 'استلام'}</p>
      </div>

      <div class="order-items">
        ${order.items.map(i => `<span>${i.name} × ${i.qty}</span>`).join('')}
      </div>

      <div class="order-actions">
        <button onclick="changeStatus('${order.id}', 'preparing')">بيتحضر</button>
        <button onclick="changeStatus('${order.id}', 'done')">تم التسليم</button>
        <button onclick="changeStatus('${order.id}', 'cancelled')">إلغاء</button>
      </div>

    </div>

  `).join('');

}

// ============================================
// تغيير حالة الأوردر
// ============================================

async function changeStatus(orderId, newStatus) {

  await updateOrderStatus(orderId, newStatus);
  loadOrders();

}

// ============================================
// ترجمة الحالة للعربي
// ============================================

function statusLabel(status) {

  const labels = {
    'new': 'جديد',
    'preparing': 'بيتحضر',
    'done': 'تم التسليم',
    'cancelled': 'ملغي'
  };

  return labels[status] || status;

}

// ============================================
// تحميل المنيو في لوحة التحكم
// ============================================

async function loadAdminMenu() {

  let menu = await getMenuFromFirebase();

  if (menu.length === 0) menu = PRODUCTS;

  adminMenuCache = menu;

  renderAdminTabs();
  renderAdminMenu();

  const searchInput = document.getElementById('adminSearchInput');

  if (searchInput && !searchInput.dataset.bound) {

    searchInput.dataset.bound = '1';

    searchInput.addEventListener('input', (e) => {

      adminCurrentSearch = e.target.value.trim().toLowerCase();
      renderAdminMenu();

    });

  }

}

// ============================================
// عرض تبويبات الفئات
// ============================================

function renderAdminTabs() {

  const tabsEl = document.getElementById('adminMenuTabs');
  if (!tabsEl) return;

  tabsEl.innerHTML = Object.entries(CATEGORIES).map(([key, label]) => `

    <button class="tab ${key === adminCurrentCategory ? 'active' : ''}" onclick="filterAdminCategory('${key}', this)">
      ${label}
    </button>

  `).join('');

}

// ============================================
// فلترة الفئة
// ============================================

function filterAdminCategory(cat, btn) {

  adminCurrentCategory = cat;

  document.querySelectorAll('#adminMenuTabs .tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');

  renderAdminMenu();

}

// ============================================
// عرض الأصناف (مع زرار تعديل)
// ============================================

function renderAdminMenu() {

  const listEl = document.getElementById('adminMenuList');
  if (!listEl) return;

  let list = adminMenuCache;

  if (adminCurrentCategory !== 'all') {
    list = list.filter(p => p.category === adminCurrentCategory);
  }

  if (adminCurrentSearch) {
    list = list.filter(p =>
      p.name.toLowerCase().includes(adminCurrentSearch) ||
      (p.desc || '').toLowerCase().includes(adminCurrentSearch)
    );
  }

  if (list.length === 0) {
    listEl.innerHTML = '<p class="cart-empty">مفيش نتائج مطابقة</p>';
    return;
  }

  listEl.innerHTML = list.map(p => `

    <div class="admin-product-row">

      <img src="${p.img}" alt="${p.name}">

      <div>
        <b>${p.name}</b>
        <span>${p.price} ج</span>
      </div>

      <button onclick="openEditModal('${p.id}')" class="btn-edit">✏️ تعديل</button>

      <button onclick="removeProduct('${p.id}')">🗑 حذف</button>

    </div>

  `).join('');

}

// ============================================
// إضافة صنف جديد
// ============================================

async function addNewProduct() {

  const name = document.getElementById('pName').value.trim();
  const desc = document.getElementById('pDesc').value.trim();
  const price = parseFloat(document.getElementById('pPrice').value);
  const category = document.getElementById('pCategory').value;
  const img = document.getElementById('pImg').value.trim() || 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400';

  if (!name || !price) {
    alert('اكتب الاسم والسعر');
    return;
  }

  await addProductToFirebase({ name, desc, price, category, img });

  alert('✅ تم إضافة الصنف');

  loadAdminMenu();

  document.getElementById('pName').value = '';
  document.getElementById('pDesc').value = '';
  document.getElementById('pPrice').value = '';
  document.getElementById('pImg').value = '';

}

// ============================================
// حذف صنف
// ============================================

async function removeProduct(id) {

  if (!confirm('متأكد إنك عايز تحذف الصنف ده؟')) return;

  await deleteProductFromFirebase(id);

  alert('✅ تم الحذف');

  loadAdminMenu();

}

// ============================================
// فتح مودال تعديل الصنف
// ============================================

function openEditModal(id) {

  const product = adminMenuCache.find(p => p.id === id);

  if (!product) {
    alert('الصنف مش موجود');
    return;
  }

  document.getElementById('editProductId').value = id;
  document.getElementById('editName').value = product.name || '';
  document.getElementById('editDesc').value = product.desc || '';
  document.getElementById('editPrice').value = product.price || 0;
  document.getElementById('editCategory').value = product.category || 'hot-coffee';
  document.getElementById('editImg').value = product.img || '';

  document.getElementById('editProductModal').style.display = 'flex';

}

// ============================================
// إغلاق مودال التعديل
// ============================================

function closeEditModal() {

  document.getElementById('editProductModal').style.display = 'none';

}

// ============================================
// حفظ تعديلات الصنف
// ============================================

async function saveEditedProduct() {

  const id = document.getElementById('editProductId').value;
  const name = document.getElementById('editName').value.trim();
  const desc = document.getElementById('editDesc').value.trim();
  const price = parseFloat(document.getElementById('editPrice').value);
  const category = document.getElementById('editCategory').value;
  const img = document.getElementById('editImg').value.trim();

  if (!name || !price) {
    alert('اكتب الاسم والسعر');
    return;
  }

  try {

    await db.collection('menu').doc(id).update({
      name: name,
      desc: desc,
      price: price,
      category: category,
      img: img,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    });

    alert('✅ تم حفظ التعديلات');
    closeEditModal();
    loadAdminMenu();

  } catch (e) {

    console.error(e);
    alert('❌ حصل خطأ في الحفظ');

  }

}
// ============================================
// تحميل الإعدادات
// ============================================

async function loadSettings() {

  try {

    const doc = await db.collection('settings').doc('main').get();

    if (doc.exists) {

      const s = doc.data();

      document.getElementById('setCafeName').value = s.cafeName || '';
      document.getElementById('setWhatsapp').value = s.whatsapp || '';
      document.getElementById('setPhone').value = s.phone || '';
      document.getElementById('setAddress').value = s.address || '';
      document.getElementById('setHours').value = s.hours || '';
      document.getElementById('setLogo').value = s.logo || '';
      document.getElementById('setHero').value = s.hero || '';
      document.getElementById('setFacebook').value = s.facebook || '';
      document.getElementById('setInstagram').value = s.instagram || '';

    }

  } catch (e) {
    console.error(e);
  }

}

// ============================================
// حفظ الإعدادات
// ============================================

async function saveSettings() {

  const data = {
    cafeName: document.getElementById('setCafeName').value.trim(),
    whatsapp: document.getElementById('setWhatsapp').value.trim(),
    phone: document.getElementById('setPhone').value.trim(),
    address: document.getElementById('setAddress').value.trim(),
    hours: document.getElementById('setHours').value.trim(),
    logo: document.getElementById('setLogo').value.trim(),
    hero: document.getElementById('setHero').value.trim(),
    facebook: document.getElementById('setFacebook').value.trim(),
    instagram: document.getElementById('setInstagram').value.trim(),
    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
  };

  try {

    await db.collection('settings').doc('main').set(data, { merge: true });
    alert('✅ تم حفظ الإعدادات');

  } catch (e) {

    console.error(e);
    alert('❌ حصل خطأ');

  }

}