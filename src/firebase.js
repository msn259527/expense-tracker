// Import Firebase functions
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your Firebase config (copy from Firebase Console)
const firebaseConfig = {
  apiKey: "AIzaSyCjf63LnJiar6tyhl4vb20eAR7-zFwTPzc",
  authDomain: "expensetracker-1a8c2.firebaseapp.com",
  projectId: "expensetracker-1a8c2",
  storageBucket: "expensetracker-1a8c2.firebasestorage.app",
  messagingSenderId: "952955041127",
  appId: "1:952955041127:web:520618c899449633006bc2",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);   // export auth
export const db = getFirestore(app); // export Firestore
