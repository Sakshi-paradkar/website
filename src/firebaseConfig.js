import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDAjcAQ-6O3eBi7xXaQ0fWi6dguEHgul8E",
  authDomain: "mango-website-84387.firebaseapp.com",
  projectId: "mango-website-84387",
  storageBucket: "mango-website-84387.firebasestorage.app",
  messagingSenderId: "264349950017",
  appId: "1:264349950017:web:721a326aa50e21372126c0",
  measurementId: "G-PH2PSEEL4N"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
