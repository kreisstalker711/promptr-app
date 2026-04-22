import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCTwsCFSxaepT7WgI6JusVEO5PykEnN3Q0",
  authDomain: "chat-corp-62e87.firebaseapp.com",
  projectId: "chat-corp-62e87",
  storageBucket: "chat-corp-62e87.firebasestorage.app",
  messagingSenderId: "264446917508",
  appId: "1:264446917508:web:cafa359e76789bf18b3bd1",
  measurementId: "G-G8N3Z856DN",
};

const app = initializeApp(firebaseConfig);

isSupported()
  .then((supported) => {
    if (supported) {
      getAnalytics(app);
    }
  })
  .catch(() => {});

export const db = getFirestore(app);
export const auth = getAuth(app);

export default app;
