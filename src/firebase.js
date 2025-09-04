




import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAiHuW7hKMBZCsMgNvpo0-8UPqOJbCE9FI",
  authDomain: "popx-fc1ae.firebaseapp.com",
  projectId: "popx-fc1ae",
  storageBucket: "popx-fc1ae.firebasestorage.app",
  messagingSenderId: "788719393586",
  appId: "1:788719393586:web:7572987c5e814b36c2152b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Firebase Authentication
export const auth = getAuth(app);