import { db } from "../../Firebase/firebase.config";
import { doc, setDoc, getDoc, updateDoc } from "firebase/firestore";

export const saveUser = async (user, role) => {
  const userInfo = {
    name: user?.displayName,
    photo: user?.photoURL,
    email: user?.email,
    role: role,
  };
  console.log(userInfo);
  const userRef = doc(db, "users", user?.email);
  await setDoc(userRef, userInfo, { merge: true });
  return userInfo;
};

export const updateUser = async (userData) => {
  const userRef = doc(db, "users", userData?.email);
  await updateDoc(userRef, userData);
  return userData;
};

export const getUser = async (user) => {
  const userRef = doc(db, "users", user);
  const snap = await getDoc(userRef);
  return snap.exists() ? snap.data() : null;
};

export const getToken = async (email) => {
  console.log(email);
  // Firebase handles JWT internally via auth tokens
  return { success: true, token: "firebase-auth-token" };
};