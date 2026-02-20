import type { Role } from "@/types/auth.types";

export interface User {
  id: string;
  username: string;
  password: string;
  role: Role;
}

export const users: User[] = [
  { id: "u1", username: "yash", password: "1234", role: "user" },
  { id: "u2", username: "admin", password: "admin123", role: "admin" },
  { id: "u3", username: "rahul", password: "1234", role: "user" },
  { id: "u4", username: "neha", password: "1234", role: "user" },
];