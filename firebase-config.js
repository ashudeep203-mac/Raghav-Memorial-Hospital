/*
  Raghav Memorial Hospital - Firebase configuration
  Project: raghav-memorial
*/
window.RMH_FIREBASE_CONFIG = {
  apiKey: "AIzaSyCtyDnXaz77UB0Z3ur4vFLmrHmtIJbDzZM",
  authDomain: "raghav-memorial.firebaseapp.com",
  projectId: "raghav-memorial",
  storageBucket: "raghav-memorial.firebasestorage.app",
  messagingSenderId: "386425318709",
  appId: "1:386425318709:web:43f3af0d3298e7b782707c",
  measurementId: "G-3GD3YQ9CZC"
};

window.RMH_FB = null;
try {
  const c = window.RMH_FIREBASE_CONFIG;
  const valid = c && c.apiKey && c.projectId;
  if (valid && window.firebase) {
    const app = firebase.initializeApp(c);
    window.RMH_FB = {
      app,
      db: firebase.firestore(),
      auth: firebase.auth()
    };
  }
} catch (e) {
  console.error('Firebase initialization failed:', e);
}
