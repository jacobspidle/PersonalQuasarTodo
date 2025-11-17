// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'


const firebaseConfig = {
  apiKey: "AIzaSyAKarEd6bh2hvKxjQm_waoF5G1xm-nfylc",
  authDomain: "quasartodolist-b9548.firebaseapp.com",
  projectId: "quasartodolist-b9548",
  storageBucket: "quasartodolist-b9548.firebasestorage.app",
  messagingSenderId: "722565222752",
  appId: "1:722565222752:web:a287d2bb65e05e8bcb8e05"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

export default db;
