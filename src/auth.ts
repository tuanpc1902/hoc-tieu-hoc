/** Parent sign-in with email and password. Children have no accounts. */
import NextAuth, { CredentialsSignin } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";
import { db } from "./lib/db";
import { checkSecret, normaliseEmail } from "./lib/parent/accounts";

export class Locked extends CredentialsSignin {
  code = "locked";
}

const credentials = z.object({ email: z.string().max(200), password: z.string().max(200) });

export const { auth, signIn, signOut } = NextAuth({
  session: { strategy: "jwt" },
  pages: { signIn: "/parent/setup" },
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      // The attempt limit lives here so that no route into sign-in can skip it.
      async authorize(input) {
        const { email, password } = credentials.parse(input);
        const parent = await db.parent.findUnique({ where: { email: normaliseEmail(email) } });
        if (!parent) return null;
        const result = await checkSecret(db, parent.id, "password", password, new Date());
        if (result === "locked") throw new Locked();
        return result === "ok" ? { id: parent.id } : null;
      },
    }),
  ],
  callbacks: {
    session({ session, token }) {
      if (token.sub) session.user.id = token.sub;
      return session;
    },
  },
});
