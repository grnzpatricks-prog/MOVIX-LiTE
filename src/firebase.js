
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDGHc7i06Srx9HUCsaMfHEFbkiU80oqE_I",
  authDomain: "movix-7ee72.firebaseapp.com",
  projectId: "movix-7ee72",
  storageBucket: "movix-7ee72.firebasestorage.app",
  messagingSenderId: "518674470987",
  appId: "1:518674470987:web:a273ab6ec5cc51343195ce",
  measurementId: "G-QTFKM6ZC6D"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);

