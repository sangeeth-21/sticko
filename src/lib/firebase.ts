import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBexb5bIY8JvIDrkFUeumCP8SHQvAoF4Q8",
  authDomain: "stiqr-specd.firebaseapp.com",
  projectId: "stiqr-specd",
  storageBucket: "stiqr-specd.firebasestorage.app",
  messagingSenderId: "840696550298",
  appId: "1:840696550298:web:6143bcb285fc50f9d6a023",
  measurementId: "G-E3CK90BWRD"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { app, auth, googleProvider };
