/*
  ============================================
  firebase-db.js — ربط Firebase
  ============================================
  مسؤول عن:
  1) حفظ الأوردرات في Firestore
  2) قراءة الأصناف من Firestore (لو موجودة)
  3) جلب الأوردرات للمدير
*/

// ============================================
// حفظ أوردر جديد في Firestore
// ============================================

async function saveOrderToFirebase(orderData) {

    try {
  
      const docRef = await db.collection('orders').add({
        ...orderData,
        // بيانات الأوردر
  
        status: 'new',
        // الحالة الافتراضية: جديد
  
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
        // وقت الإنشاء (من سيرفر Firebase)
  
      });
  
      console.log('✅ تم حفظ الأوردر:', docRef.id);
      // نطبع في الكونسول
  
      return docRef.id;
      // نرجع رقم الأوردر
  
    } catch (e) {
  
      console.error('❌ خطأ في حفظ الأوردر:', e);
      // لو حصل خطأ
  
      return null;
  
    }
  
  }
  
  // ============================================
  // جلب كل الأوردرات (للمدير)
  // ============================================
  
  async function getAllOrders() {
  
    try {
  
      const snapshot = await db.collection('orders')
        .orderBy('createdAt', 'desc')
        // الأحدث الأول
  
        .get();
  
      return snapshot.docs.map(doc => ({
        id: doc.id,
        // رقم الأوردر
  
        ...doc.data()
        // باقي البيانات
  
      }));
  
    } catch (e) {
  
      console.error('❌ خطأ في جلب الأوردرات:', e);
      return [];
  
    }
  
  }
  
  // ============================================
  // تحديث حالة الأوردر
  // ============================================
  
  async function updateOrderStatus(orderId, newStatus) {
  
    try {
  
      await db.collection('orders').doc(orderId).update({
        status: newStatus,
        // الحالة الجديدة
  
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        // وقت التحديث
  
      });
  
      console.log('✅ تم تحديث حالة الأوردر');
      return true;
  
    } catch (e) {
  
      console.error('❌ خطأ:', e);
      return false;
  
    }
  
  }
  
  // ============================================
  // إضافة صنف جديد (للمدير)
  // ============================================
  
  async function addProductToFirebase(product) {
  
    try {
  
      const docRef = await db.collection('menu').add({
        ...product,
        // بيانات الصنف
  
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
  
      });
  
      console.log('✅ تم إضافة الصنف:', docRef.id);
      return docRef.id;
  
    } catch (e) {
  
      console.error('❌ خطأ:', e);
      return null;
  
    }
  
  }
  
  // ============================================
  // حذف صنف (للمدير)
  // ============================================
  
  async function deleteProductFromFirebase(productId) {
  
    try {
  
      await db.collection('menu').doc(productId).delete();
      // نحذف الصنف
  
      console.log('✅ تم حذف الصنف');
      return true;
  
    } catch (e) {
  
      console.error('❌ خطأ:', e);
      return false;
  
    }
  
  }
  
  // ============================================
  // جلب كل الأصناف من Firestore
  // ============================================
  
  async function getMenuFromFirebase() {
  
    try {
  
      const snapshot = await db.collection('menu').get();
      // نجيب كل الأصناف
  
      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
  
    } catch (e) {
  
      console.error('❌ خطأ:', e);
      return [];
  
    }
  
  }