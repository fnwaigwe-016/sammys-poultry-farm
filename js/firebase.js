import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCLNWGJR-mg8u-XEGM-foO-ZoFEIy3X5pg",
  authDomain: "sammys-poultry-farm.firebaseapp.com",
  projectId: "sammys-poultry-farm",
  storageBucket: "sammys-poultry-farm.firebasestorage.app",
  messagingSenderId: "26404850934",
  appId: "1:26404850934:web:e7f8cf66d4e6dde3ff30d7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);