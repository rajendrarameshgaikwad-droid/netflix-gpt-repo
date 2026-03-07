// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth} from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC1ZAic-cbOrVIHuclEupht0y15Dt0K2Iw",
  authDomain: "netflix-gpt-7bb83.firebaseapp.com",
  projectId: "netflix-gpt-7bb83",
  storageBucket: "netflix-gpt-7bb83.firebasestorage.app",
  messagingSenderId: "159313442121",
  appId: "1:159313442121:web:4aac575781be03534d9698",
  measurementId: "G-DR0BN40H37"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth();