import { initializeApp, getApps, getApp } from "firebase/app";
import { getDatabase } from "firebase/database";

/* Replace with your Firebase config */
const firebaseConfig = {
  apiKey: "AIzaSyD-ccTXDf9P-yQkkfCQKsuyiPK4Euuwltg",
  authDomain: "ev-battery-health-65f75.firebaseapp.com",
  databaseURL: "https://ev-battery-health-65f75-default-rtdb.firebaseio.com",
  projectId: "ev-battery-health-65f75",
  storageBucket: "ev-battery-health-65f75.firebasestorage.app",
  messagingSenderId: "279613683821",
  appId: "1:279613683821:web:3bd5ba7a4c2f48df066764",
  measurementId: "G-4SBQ63DPCR"
};

/* Prevent duplicate init in Next.js */
const app = getApps().length
  ? getApp()
  : initializeApp(firebaseConfig);

/* Realtime DB */
export const db = getDatabase(app);

export default app;