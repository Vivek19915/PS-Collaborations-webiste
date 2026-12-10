import "server-only";
import { envAdmins, isEnvAdmin } from "@/lib/auth";
import { readUsers } from "@/lib/users-store";

export type UserListItem = {
  email: string;
  role: "admin" | "poster";
  permanent: boolean;
  createdAt: string | null;
  createdBy: string | null;
};

/** Everyone who can sign in. Never includes password hashes. */
export async function listAllUsers(): Promise<UserListItem[]> {
  const fileUsers = await readUsers();
  return [
    ...envAdmins().map((a) => ({
      email: a.email,
      role: "admin" as const,
      permanent: true,
      createdAt: null,
      createdBy: null,
    })),
    ...fileUsers
      .filter((u) => !isEnvAdmin(u.email))
      .map((u) => ({
        email: u.email,
        role: u.role,
        permanent: false,
        createdAt: u.createdAt,
        createdBy: u.createdBy,
      })),
  ];
}
