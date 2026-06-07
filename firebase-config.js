const firebaseConfig = {
  apiKey: "AIzaSyBrUFeNQY6SBqp5-Z8vynJR8IkiwwyxP4A",
  authDomain: "ecogestion-academy.firebaseapp.com",
  projectId: "ecogestion-academy",
  storageBucket: "ecogestion-academy.firebasestorage.app",
  messagingSenderId: "45864599096",
  appId: "1:45864599096:web:0804ef244436b4f2ea70cd",
  measurementId: "G-X0SWJS29KZ",
};

if (window.firebase?.apps && !window.firebase.apps.length) {
  window.firebase.initializeApp(firebaseConfig);
}

const firebaseServices = window.firebase
  ? {
      auth: window.firebase.auth(),
      db: window.firebase.firestore(),
      storage: window.firebase.storage?.(),
    }
  : null;

function isFirebaseReady() {
  return Boolean(firebaseServices?.auth && firebaseServices?.db);
}
