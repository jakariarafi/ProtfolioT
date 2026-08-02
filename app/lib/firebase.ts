// lib/firebase.ts
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyBfupoXYBoKAL4ql2SpRke2TXH1A6SyhL0",
  authDomain: "protfolio-1460b.firebaseapp.com",
  databaseURL: "https://protfolio-1460b-default-rtdb.firebaseio.com",
  projectId: "protfolio-1460b",
  storageBucket: "protfolio-1460b.firebasestorage.app",
  messagingSenderId: "801045966514",
  appId: "1:801045966514:web:c49627afd21b7e987223ab",
  measurementId: "G-TKZXW4E05V"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);