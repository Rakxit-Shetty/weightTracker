import { db } from '../firebase/config';
import { collection, addDoc, getDocs, deleteDoc, doc } from 'firebase/firestore';


const dailyTrackCollection = collection(db, 'dailytracks');

export const addDailyTrack = async ({ date,weight, member }) => {
  try {
    const docRef = await addDoc(dailyTrackCollection, { date, member, weight });
    return docRef.id;
  } catch (error) {
    console.error('Error adding document:', error);
    throw error;
  }
};

const collectionName = 'progress';


export const addProgress = async (data) => {
  const docRef = await addDoc(collection(db, collectionName), data);
  return docRef.id;
};

export const getProgress = async () => {
  const querySnapshot = await getDocs(collection(db, collectionName));
  return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};

export const deleteProgress = async (id) => {
  await deleteDoc(doc(db, collectionName, id));
};