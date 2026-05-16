import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC4hbjRQ8M3Kox8sRcsD1AmAlau09ExtaA",
  authDomain: "shvorim-avi.firebaseapp.com",
  projectId: "shvorim-avi",
  storageBucket: "shvorim-avi.firebasestorage.app",
  messagingSenderId: "100101796866",
  appId: "1:100101796866:web:a475d5ac0977ed53011ef4"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);