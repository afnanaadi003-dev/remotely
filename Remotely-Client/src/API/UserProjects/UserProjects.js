import { db } from "../../Firebase/firebase.config";
import { collection, addDoc } from "firebase/firestore";

export const createProjects = async (data) => {
  const ref = collection(db, "userProjects");
  const docRef = await addDoc(ref, data);
  return { insertedId: docRef.id };
};