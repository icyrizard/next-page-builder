import NextAuth from "next-auth";
import { UserService } from "@/app/services/user/user.service";
import { UserInsertSchema } from "@/app/services/user/user-service.types";
import Google from "@auth/core/providers/google";

const userService = new UserService();

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],
  trustHost: true,
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async signIn({ user, account, profile, email, credentials }) {
      if (!user?.email) {
        return false;
      }

      if (!profile?.sub) {
        return false;
      }

      if (!account) {
        return false;
      }

      const localUser = await userService.findOneBySub(profile.sub);

      if (localUser) {
        return true;
      }

      try {
        const newUserData = UserInsertSchema.parse({
          email: user.email,
          username: user.name ?? "",
          provider: account.provider,
          sub: profile.sub,
        });

        if (!newUserData) {
          return false;
        }

        await userService.create(newUserData);
      } catch (error) {
        console.error(error);
        return false;
      }

      return true;
    },
    async jwt({ token, account, user, profile }) {
      if (account) {
        token.accessToken = account.access_token;
        token.providerId = account.provider;
      }

      if (profile) {
        token.profileSub = profile.sub!;
      }

      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.accessToken = token.accessToken!;
        session.sub = token.profileSub!;
        session.providerId = token.providerId!;
      }

      return session;
    },
  },
  pages: {
    signIn: "/login",
  },
});
