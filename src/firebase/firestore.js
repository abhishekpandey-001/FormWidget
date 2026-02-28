import { firestore } from "./config";
import { 
  collection,
  addDoc,
  getDocs,
  getDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  serverTimestamp,
  orderBy
} from 'firebase/firestore'

//Logic to save a new form
export const saveForm = async (userId, formData) => {
  const docRef = await addDoc(collection(firestore, 'forms'), {
    ...formData,
    userId,
    createdAt: serverTimestamp()
  })
  return docRef.id
}


//Logic to get all forms data and information

export const getUserForms = async (userId) => {
  const q = query(collection(firestore, 'forms'), where('userId', '==', userId))
  const snapshot = await getDocs(q)
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }))
}

// Logic to get all fromm responses from a specific form with form id
export const getFormResponses = async (formId) => {
  const q = query(collection(firestore, "responses"), where("formId", "==", formId));
  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

//Logic for getting total responses for the forms we have created

export const getTotalResponsesForUserForms = async (formIds) => {
  if (!formIds.length) return 0;

  const q = query(
    collection(firestore, "responses"),
    where("formId", "in", formIds.slice(0, 10)) // Firestore limit
  );

  const snapshot = await getDocs(q);
  return snapshot.size;
};

//logic for deleting a form

export const deleteForm = async (formId) => {
  await deleteDoc(doc(firestore, 'forms', formId))
}