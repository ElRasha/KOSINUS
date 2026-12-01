
import type { Timestamp } from "firebase/firestore";

export type UserRole = "admin" | "cashier";

export type UserStatus = "active" | "disabled";

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  createdAt: Timestamp;
}
