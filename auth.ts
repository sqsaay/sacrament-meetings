import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { authConfig } from './auth.config';

const credentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  trustHost: true,
  session: {
    strategy: 'jwt',
  },
  providers: [
    Credentials({
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const parsed = credentialsSchema.safeParse(credentials);
        if (!parsed.success) {
          return null;
        }

        const adminEmail = process.env.ADMIN_EMAIL;
        const passwordHash = process.env.ADMIN_PASSWORD_HASH;
        if (!adminEmail || !passwordHash) {
          throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD_HASH must be configured.');
        }

        if (parsed.data.email.trim().toLowerCase() !== adminEmail.trim().toLowerCase()) {
          return null;
        }

        const passwordMatches = await bcrypt.compare(parsed.data.password, passwordHash);
        if (!passwordMatches) {
          return null;
        }

        const normalizedEmail = adminEmail.trim().toLowerCase();
        return {
          id: normalizedEmail,
          email: normalizedEmail,
          name: normalizedEmail,
        };
      },
    }),
  ],
});
