// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDQgpUdqRJCLLmkJbuvvXEjxG_VP3MWUWM",
  authDomain: "batminton-shop.firebaseapp.com",
  projectId: "batminton-shop",
  storageBucket: "batminton-shop.firebasestorage.app",
  messagingSenderId: "62516189729",
  appId: "1:62516189729:web:65b2f5dff23b85352f6160",
  measurementId: "G-7EYTEE49YH"
};

firebase.initializeApp(firebaseConfig);

const db = firebase.firestore();
const auth = firebase.auth();
