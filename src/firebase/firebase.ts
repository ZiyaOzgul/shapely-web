import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBEbaBh1JZ5YFmT0fui8W0TI7Pp1CjC6wA",
  authDomain: "shapely-eb950.firebaseapp.com",
  projectId: "shapely-eb950",
  storageBucket: "shapely-eb950.firebasestorage.app",
  messagingSenderId: "712093207035",
  appId: "1:712093207035:web:9dbd5fa59c5a1ad10b235e",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;
