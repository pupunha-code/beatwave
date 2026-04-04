import 'dotenv/config';
import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { username } from 'better-auth/plugins';
import { createPostgresClient, drizzle, schema } from '@beatwave/database';

const client = createPostgresClient();
const db = drizzle(client, { schema });
const trustedOrigins = (process.env.URL_FRONTEND ?? '')
  .split(',')
  .map((origin) => origin.trim())
  .filter((origin) => origin.length > 0);

export const auth = betterAuth({
  database: drizzleAdapter(db, { provider: 'pg' }),
  databaseHooks: {
    user: {
      update: {
        before: async (userData, context) => {
          if (!context?.path.startsWith('/callback/')) {
            return;
          }

          if (
            typeof userData.email !== 'string' ||
            userData.email.length === 0
          ) {
            return;
          }

          const existingUser =
            await context.context.internalAdapter.findUserByEmail(
              userData.email.toLowerCase(),
              { includeAccounts: true },
            );

          if (!existingUser) {
            return;
          }

          return {
            data: {
              ...(existingUser.user.name
                ? { name: existingUser.user.name }
                : {}),
              ...(existingUser.user.image
                ? { image: existingUser.user.image }
                : {}),
            },
          };
        },
      },
    },
  },
  plugins: [username()],
  trustedOrigins,
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
      overrideUserInfoOnSignIn: true,
    },
    twitter: {
      clientId: process.env.TWITTER_CLIENT_ID as string,
      clientSecret: process.env.TWITTER_CLIENT_SECRET as string,
      overrideUserInfoOnSignIn: true,
    },
    spotify: {
      clientId: process.env.SPOTIFY_CLIENT_ID as string,
      clientSecret: process.env.SPOTIFY_CLIENT_SECRET as string,
      overrideUserInfoOnSignIn: true,
    },
  },
  emailAndPassword: { enabled: true },
});
