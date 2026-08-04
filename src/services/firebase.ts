import { initializeApp, getApps, getApp, FirebaseApp } from '@firebase/app';
import {
  initializeAuth,
  getAuth,
  connectAuthEmulator,
  getReactNativePersistence,
  Auth,
} from '@firebase/auth';
import {
  getFirestore,
  connectFirestoreEmulator,
  Firestore,
} from '@firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import { firebaseConfig, useEmulator, emulatorHost } from '../config/firebase.config';

let app: FirebaseApp;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApp();
}

let authInstance: Auth | undefined;
let authEmulatorConnected = false;

export const getAuthInstance = (): Auth => {
  if (authInstance) {
    return authInstance;
  }

  // IMPORTANT: Import every Firebase module from the @firebase/* subpackages so
  // the whole app shares ONE @firebase/app (and thus one auth component
  // registry) at bundle time. The `firebase/*` umbrella packages make Metro
  // resolve a separate ESM @firebase/app copy, so registerAuth() writes into a
  // different registry than the app, throwing
  // "Component auth has not been registered yet".
  if (Platform.OS === 'web') {
    authInstance = getAuth(app);
  } else {
    try {
      authInstance = initializeAuth(app, {
        persistence: getReactNativePersistence(AsyncStorage),
      });
    } catch (_error) {
      // Already initialized (e.g. during a Fast Refresh re-import).
      authInstance = getAuth(app);
    }
  }

  if (useEmulator && !authEmulatorConnected) {
    try {
      connectAuthEmulator(authInstance, `http://${emulatorHost}:9099`, {
        disableWarnings: true,
      });
      authEmulatorConnected = true;
    } catch (error) {
      console.warn('⚠️ Failed to connect to Firebase Auth Emulator:', error);
    }
  }

  return authInstance;
};

export const db: Firestore = getFirestore(app);

if (useEmulator) {
  try {
    connectFirestoreEmulator(db, emulatorHost, 8080);
    console.log(`✅ Connected to Firebase Emulators at ${emulatorHost}`);
  } catch (error) {
    console.warn('⚠️ Failed to connect to Firebase Firestore Emulator:', error);
  }
}

export default app;