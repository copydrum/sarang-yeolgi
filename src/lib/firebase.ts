import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
    apiKey: "AIzaSyCyFHpY-necIsbesLAB_o3_JPJjYwJhH3o",
    authDomain: "sarang-yeolgi.firebaseapp.com",
    projectId: "sarang-yeolgi",
    storageBucket: "sarang-yeolgi.firebasestorage.app",
    messagingSenderId: "313193780952",
    appId: "1:313193780952:web:9cc66079c01ae8639fe9ad"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

export { app, db, auth, storage };
