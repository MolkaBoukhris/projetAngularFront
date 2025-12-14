// src/firebase-config.ts
import { initializeApp } from "firebase/app";
import { getMessaging } from "firebase/messaging";

// ⚡ Configuration copiée depuis Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSyBFS...BypY",
  authDomain: "absence-app-20e64.firebaseapp.com",
  projectId: "absence-app-20e64",
  storageBucket: "absence-app-20e64.appspot.com",
  messagingSenderId: "33623877590",
  appId: "1:33623877590:web:abe3e2cb32e6ac87caa677",
  measurementId: "G-VKR6SGML73"
};

// Initialisation Firebase
const app = initializeApp(firebaseConfig);

// Exporter le service de notification
export const messaging = getMessaging(app);
