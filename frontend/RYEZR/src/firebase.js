import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBS9FvB98qoRDZqUvpS-TxHKzhhFN_uQhI",
  authDomain: "ryezr-7abb7.firebaseapp.com",
  projectId: "ryezr-7abb7",
  storageBucket: "ryezr-7abb7.appspot.com",
  messagingSenderId: "43226541338",
  appId: "1:43226541338:web:72ab0c4c392512dcf990a3",
  measurementId: "G-7MNKTY97WM"
};

// 🔥 THIS LINE WAS MISSING
const app = initializeApp(firebaseConfig);

// 🔥 EXPORT AUTH (VERY IMPORTANT)
export const auth = getAuth(app);