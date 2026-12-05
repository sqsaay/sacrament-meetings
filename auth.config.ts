import type { NextAuthConfig } from 'next-auth';

export const authConfig = {
  pages: {
    signIn: '/login',
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
      const isLoggedIn =
        Boolean(auth?.user?.email)
        && auth?.user?.email?.toLowerCase() === adminEmail;
      const pathname = nextUrl.pathname;
      const isProtected =
        pathname === '/meetings/new'
        || /^\/meetings\/[^/]+\/edit$/.test(pathname);

      if (isProtected && !isLoggedIn) {
        return false;
      }

      if (pathname === '/login' && isLoggedIn) {
        return Response.redirect(new URL('/meetings', nextUrl));
      }

      return true;
    },
  },
  providers: [],
} satisfies NextAuthConfig;
