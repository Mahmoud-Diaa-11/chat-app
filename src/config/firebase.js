import { initializeApp } from "firebase/app";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
} from "firebase/auth";
import { getFirestore, doc, setDoc, query, getDocs, collection, where } from "firebase/firestore";
import { last } from "firebase/firestore/pipelines";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyARQIUZHYICKnnFnzmwq4FekskNTnCazJA",
  authDomain: "chat-app-mdd.firebaseapp.com",
  projectId: "chat-app-mdd",
  storageBucket: "chat-app-mdd.firebasestorage.app",
  messagingSenderId: "124183819381",
  appId: "1:124183819381:web:6ab6787320a15ca814b43c",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export const signup = async (username, email, password) => {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;
    await setDoc(doc(db, "users", user.uid), {
      id: user.uid,
      username: username.toLowerCase(),
      email,
      name: "",
      bio: "Hey There i am using chat app",
      avatar: "",
      lastSeen: Date.now(),
    });
    await setDoc(doc(db, "userChats", user.uid), {
      chatData: [],
    });
  } catch (error) {
    console.error("Error signing up:", error);
    toast.error(error.code.split("/")[1].split("-").join(" "));
  }
};

export const signin = async (email, password) => {
  try {
    await signInWithEmailAndPassword(auth, email, password);
  } catch (error) {
    console.error("Error signing in:", error);
    toast.error(error.code.split("/")[1].split("-").join(" "));
  }
};

export const logout = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("Error signing out:", error);
    toast.error(error.code.split("/")[1].split("-").join(" "));
  }
};

export const resetPassword = async (email) => {
  try {
    const userRef = collection(db, "users");
    const q = query(userRef, where("email", "==", email));
    const querySnapshot = await getDocs(q);
    if (!querySnapshot.empty) {
      await sendPasswordResetEmail(auth, email);
      toast.success("Password reset email sent!");
    } else {
      toast.error("No user found with this email.");
    }
  } catch (error) {
    toast.error(error.message);
  }
};
