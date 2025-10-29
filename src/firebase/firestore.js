import { 
  collection, 
  addDoc, 
  deleteDoc, 
  doc, 
  getDocs, 
  query, 
  where 
} from 'firebase/firestore';
import { db } from './config';

export const addToWatchlist = async (userId, movie) => {
  try {
    const docRef = await addDoc(collection(db, 'watchlists'), {
      userId,
      movieId: movie.id,
      title: movie.title,
      poster_path: movie.poster_path,
      release_date: movie.release_date,
      vote_average: movie.vote_average,
      overview: movie.overview,
      addedAt: new Date()
    });
    return docRef.id;
  } catch (error) {
    console.error('Error adding to watchlist:', error);
    throw error;
  }
};

export const removeFromWatchlist = async (userId, movieId) => {
  try {
    const q = query(
      collection(db, 'watchlists'),
      where('userId', '==', userId),
      where('movieId', '==', movieId)
    );
    const querySnapshot = await getDocs(q);
    querySnapshot.forEach(async (doc) => {
      await deleteDoc(doc.ref);
    });
  } catch (error) {
    console.error('Error removing from watchlist:', error);
    throw error;
  }
};

export const getUserWatchlist = async (userId) => {
  try {
    const q = query(
      collection(db, 'watchlists'),
      where('userId', '==', userId)
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('Error getting watchlist:', error);
    throw error;
  }
};
