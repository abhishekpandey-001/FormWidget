import { initializeApp } from "firebase/app"
import { getAuth } from "firebase/auth"
import { getFirestore } from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyD2hlMxDme2VaabHqVu7n9PiDrN0PKrYTg",
  authDomain: "form-creator-3a327.firebaseapp.com",
  projectId: "form-creator-3a327",
  storageBucket: "form-creator-3a327.firebasestorage.app",
  messagingSenderId: "626313033154",
  appId: "1:626313033154:web:fa1cc38b64eee13ca7525b"
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const firestore = getFirestore(app)