import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB-TNqETVKzNbKNZsCJWLAMGgDFyluIVao",
  authDomain: "urna-eletronica-26.firebaseapp.com",
  projectId: "urna-eletronica-26",
  storageBucket: "urna-eletronica-26.firebasestorage.app",
  messagingSenderId: "646200195319",
  appId: "1:646200195319:web:e0fcf1077601ba32353bf2",
  measurementId: "G-3E29VCE90P"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);