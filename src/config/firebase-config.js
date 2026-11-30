// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCB6bFBxOmiiXxRA4NsfLPe3axuqkHKwMs",
    authDomain: "expense-tracker-ea677.firebaseapp.com",
    projectId: "expense-tracker-ea677",
    storageBucket: "expense-tracker-ea677.firebasestorage.app",
    messagingSenderId: "397403870708",
    appId: "1:397403870708:web:1fc9cbb6f594afe00b15a1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);