import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged as firebaseOnAuthStateChanged,
  updateProfile,
  User as FirebaseUser,
} from '@firebase/auth';
import { getAuthInstance } from './firebase';
import { User, LoginCredentials, RegisterData } from '../types/auth.types';
import { getReadableErrorMessage } from '../utils/error.utils';

const mapFirebaseUser = (firebaseUser: FirebaseUser | null): User | null => {
  if (!firebaseUser) return null;
  return {
    uid: firebaseUser.uid,
    email: firebaseUser.email,
    displayName: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'Gig Worker',
    photoURL: firebaseUser.photoURL,
  };
};

export const AuthService = {
  async login({ email, password }: LoginCredentials): Promise<User> {
    try {
      const auth = getAuthInstance();
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = mapFirebaseUser(userCredential.user);
      if (!user) throw new Error('User not found after sign in.');
      return user;
    } catch (error: any) {
      throw new Error(getReadableErrorMessage(error));
    }
  },

  async register({ email, password, name }: RegisterData): Promise<User> {
    try {
      const auth = getAuthInstance();
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      if (userCredential.user) {
        await updateProfile(userCredential.user, { displayName: name });
      }
      const user = mapFirebaseUser(userCredential.user);
      if (!user) throw new Error('User creation failed.');
      return { ...user, displayName: name };
    } catch (error: any) {
      throw new Error(getReadableErrorMessage(error));
    }
  },

  async logout(): Promise<void> {
    try {
      const auth = getAuthInstance();
      await firebaseSignOut(auth);
    } catch (error: any) {
      throw new Error(getReadableErrorMessage(error));
    }
  },

  subscribeToAuthChanges(callback: (user: User | null) => void) {
    const auth = getAuthInstance();
    return firebaseOnAuthStateChanged(auth, (firebaseUser) => {
      callback(mapFirebaseUser(firebaseUser));
    });
  },
};
