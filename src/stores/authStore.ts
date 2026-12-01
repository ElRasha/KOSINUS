
import { create } from "zustand";
import {
  onAuthStateChanged,
  signOut,
  type User,
} from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

import { auth, db } from "../services/firebase";
import type { UserProfile } from "../types/user";

type AuthStatus =
  | "loading"
  | "authenticated"
  | "unauthenticated"
  | "profile-missing"
  | "error";

interface AuthState {
  firebaseUser: User | null;
  profile: UserProfile | null;
  status: AuthStatus;
  error: string | null;

  initializeAuthListener: () => () => void;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  firebaseUser: null,
  profile: null,
  status: "loading",
  error: null,

  initializeAuthListener: () => {
    const unsubscribe = onAuthStateChanged(
      auth,
      async (user) => {
        if (!user) {
          set({
            firebaseUser: null,
            profile: null,
            status: "unauthenticated",
            error: null,
          });
          return;
        }

        set({
          firebaseUser: user,
          profile: null,
          status: "loading",
          error: null,
        });

        try {
          const profileRef = doc(db, "users", user.uid);
          const snapshot = await getDoc(profileRef);

          if (!snapshot.exists()) {
            set({
              firebaseUser: user,
              profile: null,
              status: "profile-missing",
            });
            return;
          }

          const profile = {
            ...snapshot.data(),
            uid: user.uid,
          } as UserProfile;

          if (profile.status !== "active") {
            await signOut(auth);
            return;
          }

          set({
            firebaseUser: user,
            profile,
            status: "authenticated",
            error: null,
          });
        } catch (error) {
          console.error("Auth profile error:", error);

          set({
            firebaseUser: user,
            profile: null,
            status: "error",
            error: "Gagal memuat profil pengguna.",
          });
        }
      }
    );

    return unsubscribe;
  },

  logout: async () => {
    await signOut(auth);
  },
}));
