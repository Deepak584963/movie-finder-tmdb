// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCcSNr8ePJJ8_gxcXethD749qJ0dNU1KMY",
  authDomain: "netflix1-b47ee.firebaseapp.com",
  projectId: "netflix1-b47ee",
  storageBucket: "netflix1-b47ee.appspot.com",
  messagingSenderId: "848429766589",
  appId: "1:848429766589:web:8673422af0ac8e58e064d4",
  measurementId: "G-1NQ1MKM84Q"
};



// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth();
