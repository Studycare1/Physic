const firebaseConfig = {
  apiKey: "AIzaSyCCSQ1hWLOr0J756GnDRqcD-eorsfj2yME",
  authDomain: "physics-chapterwise-dfc44.firebaseapp.com",
  databaseURL: "https://physics-chapterwise-dfc44-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "physics-chapterwise-dfc44",
  storageBucket: "physics-chapterwise-dfc44.firebasestorage.app",
  messagingSenderId: "516177416272",
  appId: "1:516177416272:web:e663074ece523f59b60155",
  measurementId: "G-4X15TK9CH3"
};

// === App Check initialization (centralized) ===
window._appCheckReady = new Promise((resolve) => {
  if (typeof firebase === 'undefined') {
    console.warn('Firebase SDK not loaded');
    return resolve(false);
  }
  if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);

  const SITE_KEY = '6LdVdU4uAAAAAFkfJuBSL9qZ6iR7LlbSwrD6LO5T';
  if (firebase.appCheck) {
    try {
      firebase.appCheck().activate(SITE_KEY, true);
      console.log('✅ App Check activated');
      resolve(true);
    } catch (e) {
      console.error('❌ App Check activation failed:', e);
      resolve(false);
    }
  } else {
    console.warn('⚠️ firebase.appCheck missing — SDK not loaded');
    resolve(false);
  }
});
