// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA2aL50JZkL7Q2NNo1oNIIMpQt1jFJzwRY",
  authDomain: "thyroid-f5d5a.firebaseapp.com",
  projectId: "thyroid-f5d5a",
  storageBucket: "thyroid-f5d5a.firebasestorage.app",
  messagingSenderId: "1094491776427",
  appId: "1:1094491776427:web:bc1bd025a9d5375296deee",
  measurementId: "G-8LGKN1QBHB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const analytics = getAnalytics(app);
export default app;