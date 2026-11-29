import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Apeksha Academy Firebase configuration (Teacher's Account)
const firebaseConfig = {
  apiKey: "AIzaSyBX0xHnwxkUXDAxFq420ZRsxfNQMfC-QpM",
  authDomain: "apeksha-academy-22ed4.firebaseapp.com",
  projectId: "apeksha-academy-22ed4",
  storageBucket: "apeksha-academy-22ed4.firebasestorage.app",
  messagingSenderId: "53516511520",
  appId: "1:53516511520:web:fc4b09d0f549e7b0f28f45"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore Database
export const db = getFirestore(app);

// Initialize Firebase Authentication (teacher/admin login)
export const auth = getAuth(app);
