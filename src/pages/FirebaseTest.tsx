
import { useState } from "react";
import {
  doc,
  setDoc,
  getDoc,
} from "firebase/firestore";
import {
  createUserWithEmailAndPassword,
  deleteUser,
} from "firebase/auth";

import { auth, db } from "../services/firebase";

function FirebaseTest() {
  const [firestoreStatus, setFirestoreStatus] =
    useState("Belum dites");

  const [authStatus, setAuthStatus] =
    useState("Belum dites");

  async function testFirestore() {
    try {
      setFirestoreStatus("Menghubungkan...");

      const testRef = doc(db, "system", "connection-test");

      await setDoc(testRef, {
        message: "Kosinus berhasil terhubung!",
        timestamp: new Date().toISOString(),
      });

      const snapshot = await getDoc(testRef);

      if (snapshot.exists()) {
        setFirestoreStatus(snapshot.data().message);
      }
    } catch (error) {
      console.error("Firestore error:", error);
      setFirestoreStatus("Gagal terhubung");
    }
  }

  async function testAuth() {
    try {
      setAuthStatus("Menghubungkan...");

      const email = `test-${Date.now()}@kosinus.local`;
      const password = "KosinusTest123!";

      const credential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      await deleteUser(credential.user);

      setAuthStatus("Authentication berhasil terhubung!");
    } catch (error) {
      console.error("Authentication error:", error);
      setAuthStatus("Gagal terhubung");
    }
  }

  return (
    <main style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: "24px",
      background: "#0f172a",
      color: "white",
      fontFamily: "sans-serif",
    }}>
      <h1 style={{ fontSize: "36px" }}>Kosinus</h1>

      <p>Firebase Emulator Connection Test</p>

      <section>
        <h2>Firestore</h2>
        <button onClick={testFirestore}>
          Test Firestore
        </button>
        <p>{firestoreStatus}</p>
      </section>

      <section>
        <h2>Authentication</h2>
        <button onClick={testAuth}>
          Test Authentication
        </button>
        <p>{authStatus}</p>
      </section>
    </main>
  );
}

export default FirebaseTest;
