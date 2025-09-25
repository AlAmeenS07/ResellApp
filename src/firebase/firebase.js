// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBC1vsY0wP8L5dXZq6ZXRPcVgdlyG6HtjA",
  authDomain: "shopping-cart-72470.firebaseapp.com",
  projectId: "shopping-cart-72470",
  storageBucket: "shopping-cart-72470.firebasestorage.app",
  messagingSenderId: "108231539103",
  appId: "1:108231539103:web:639ea4ab0d52a3fe2225aa"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)
export const db = getFirestore(app)