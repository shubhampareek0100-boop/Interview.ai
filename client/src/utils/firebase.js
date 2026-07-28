import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interview-22209.firebaseapp.com",
  projectId: "interview-22209",
  storageBucket: "interview-22209.firebasestorage.app",
  messagingSenderId: "287075117433",
  appId: "1:287075117433:web:b685292664f563ecf527a8",
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };