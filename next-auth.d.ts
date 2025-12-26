import NextAuth, { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string; // ajouter l'id
    } & DefaultSession["user"];
  }

  interface User {
    id: string;
  }
}
