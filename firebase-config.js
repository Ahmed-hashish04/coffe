/*
  ============================================
  firebase-config.js
  ============================================
  إعدادات Firebase — الملف ده ثابت مش هتعدله
*/

// إعدادات Firebase (من Firebase Console)
const firebaseConfig = {
  apiKey: "AIzaSyBCX4N2TOxr-iz_vvZ4ptAMiYE3Ol3depo",
  authDomain: "coofee-waizerd.firebaseapp.com",
  projectId: "coofee-waizerd",
  storageBucket: "coofee-waizerd.firebasestorage.app",
  messagingSenderId: "495740210889",
  appId: "1:495740210889:web:89d5143c161849b995c718",
  measurementId: "G-WW9LMRFGQZ"
};

// متغيرات عامة (هنستخدمها في كل الملفات)
let db = null;
let auth = null;

// تهيئة Firebase
try {
  firebase.initializeApp(firebaseConfig);
  db = firebase.firestore();
  auth = firebase.auth();
  console.log('✅ Firebase متصل');
} catch (e) {
  console.error('❌ خطأ:', e);
}