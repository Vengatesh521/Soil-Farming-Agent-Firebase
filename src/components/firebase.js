// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// Import the functions you need from the SDKs you need
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDU0H9jhtctZK2RvF_P1ZmAN4ReMAbjlfo",
  authDomain: "soil-farming-agent-81ae6.firebaseapp.com",
  projectId: "soil-farming-agent-81ae6",
  storageBucket: "soil-farming-agent-81ae6.firebasestorage.app",
  messagingSenderId: "793405096562",
  appId: "1:793405096562:web:18ef9ffb6cdaad72aef8eb",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth();
export const db = getFirestore(app);
export default app;
