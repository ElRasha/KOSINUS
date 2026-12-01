
import { useEffect } from "react";
import { useAuthStore } from "../stores/authStore";

export function useAuth() {
  const initializeAuthListener = useAuthStore(
    (state) => state.initializeAuthListener
  );

  useEffect(() => {
    const unsubscribe = initializeAuthListener();

    return () => unsubscribe();
  }, [initializeAuthListener]);
}
