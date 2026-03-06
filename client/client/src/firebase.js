// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; // <- MUST be imported
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBI1-VPsN2JHvCJ6WTtYmNwWzCu5YJL2D8",
  authDomain: "spendly-e9d1b.firebaseapp.com",
  projectId: "spendly-e9d1b",
  storageBucket: "spendly-e9d1b.firebasestorage.app",
  messagingSenderId: "871434245046",
  appId: "1:871434245046:web:bc19dc915d7c6ee36ce717",
  measurementId: "G-TETTCCNY5G"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Export auth object
export const auth = getAuth(app);

