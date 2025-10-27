// Firebase Configuration
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
import { getAnalytics, logEvent } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-analytics.js';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAn7g7xzAVwBE52SQu_aEQB0kYGe6tQHgA",
  authDomain: "resultados-electorales-46d42.firebaseapp.com",
  projectId: "resultados-electorales-46d42",
  storageBucket: "resultados-electorales-46d42.firebasestorage.app",
  messagingSenderId: "419778809881",
  appId: "1:419778809881:web:3b8e20276ad50479141a88",
  measurementId: "G-RSDE2Y7RKC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Log custom events for analytics
export function trackFilterChange(filterType, value) {
  logEvent(analytics, 'filter_change', {
    filter_type: filterType,
    filter_value: value
  });
}

export function trackTabChange(tabName) {
  logEvent(analytics, 'tab_view', {
    tab_name: tabName
  });
}

export function trackDistritoView(distrito) {
  logEvent(analytics, 'distrito_view', {
    distrito: distrito
  });
}

console.log('Firebase Analytics inicializado correctamente');
