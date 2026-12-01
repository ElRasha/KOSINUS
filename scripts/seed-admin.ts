
import { initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import {
  getFirestore,
  FieldValue,
} from "firebase-admin/firestore";
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";

// Script ini hanya boleh berjalan dengan Firebase Emulator.
process.env.FIREBASE_AUTH_EMULATOR_HOST = "127.0.0.1:9099";
process.env.FIRESTORE_EMULATOR_HOST = "127.0.0.1:8080";

const app = initializeApp({
  projectId: "demo-kosinus",
});

const auth = getAuth(app);
const db = getFirestore(app);

const rl = createInterface({ input: stdin, output: stdout });

async function main() {
  try {
    const existingAdmins = await db
      .collection("users")
      .where("role", "==", "admin")
      .limit(1)
      .get();

    if (!existingAdmins.empty) {
      throw new Error("Admin sudah ada. Bootstrap dibatalkan.");
    }

    const name = await rl.question("Nama Admin: ");
    const email = await rl.question("Email Admin: ");
    const password = await rl.question("Password Admin: ");

    if (!name.trim() || !email.trim() || password.length < 8) {
      throw new Error(
        "Nama dan email wajib diisi. Password minimal 8 karakter."
      );
    }

    const user = await auth.createUser({
      displayName: name.trim(),
      email: email.trim(),
      password,
    });

    await db.collection("users").doc(user.uid).set({
      uid: user.uid,
      name: name.trim(),
      email: email.trim(),
      role: "admin",
      status: "active",
      createdAt: FieldValue.serverTimestamp(),
    });

    console.log("\nAdmin berhasil dibuat!");
    console.log("UID:", user.uid);
    console.log("Email:", user.email);
  } catch (error) {
    console.error("\nBootstrap gagal:", error);

    process.exitCode = 1;
  } finally {
    rl.close();
  }
}

main();
