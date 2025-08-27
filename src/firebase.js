
// // Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";


// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// // For Firebase JS SDK v7.20.0 and later, measurementId is optional

const firebaseConfig = {
  apiKey: "AIzaSyDDuzHgTeejLjv37cdaxJzKWUJzgstMZag",
  authDomain: "reactdemo1-2bba4.firebaseapp.com",
  projectId: "reactdemo1-2bba4",
  storageBucket: "reactdemo1-2bba4.firebasestorage.app",
  messagingSenderId: "170382874679",
  appId: "1:170382874679:web:02b360fba6d19a38f087b2",
  measurementId: "G-PC7M4RTVL9"
};

// // Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
export const auth = getAuth(app)
export const db = getFirestore(app);