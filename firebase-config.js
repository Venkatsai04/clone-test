import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { getFirestore, collection, getDocs, addDoc, deleteDoc, doc } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

// PASTE YOUR CONFIG HERE
const firebaseConfig = {
  apiKey: "AIzaSyCTGRrdXswKfoamYsOLUx10N3b70bY0-1Q",
  authDomain: "student-agency-434.firebaseapp.com",
  databaseURL: "https://student-agency-434-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "student-agency-434",
  storageBucket: "student-agency-434.firebasestorage.app",
  messagingSenderId: "99002458997",
  appId: "1:99002458997:web:7207f2025c7590157ce93c",
  measurementId: "G-E4HMQTDTTX"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db, collection, getDocs, addDoc, deleteDoc, doc };