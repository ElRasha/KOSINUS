
import { initializeApp, getApp, getApps } from "firebase/app";
import {
  getAuth,
  connectAuthEmulator,
} from "firebase/auth";
import {
  getFirestore,
  connectFirestoreEmulator,
} from "firebase/firestore";

// Firebase configuration
const firebaseConfig = {
  apiKey: "demo-api-key",
  authDomain: "localhost",
  projectId: "demo-kosinus",
  appId: "demo-app-id",
};

// Initialize Firebase
const app = getApps().length > 0
  ? getApp()
  : initializeApp(firebaseConfig);

// Authentication
export const auth = getAuth(app);
connectAuthEmulator(auth, "http://localhost:9099", {
  disableWarnings: true,
});

// Firestore
export const db = getFirestore(app);
connectFirestoreEmulator(db, "localhost", 8080);

export default app;
