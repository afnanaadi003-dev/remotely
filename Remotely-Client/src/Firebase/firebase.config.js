// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBiZqV75PoUCmdIpM4ZZbtmy8sg0TPDNJI", 
  authDomain: "remotely-d0697.firebaseapp.com",
  projectId: "remotely-d0697",
  storageBucket: "remotely-d0697.appspot.com",
  messagingSenderId: "884842813315",
  appId: "1:884842813315:web:c97cad1dd8b12fb0d388b6", 
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);  
export const db = getFirestore(app);
export default app;