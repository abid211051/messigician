import dotenv from 'dotenv';
import { defineConfig } from 'drizzle-kit';

const envFile =
  process.env['NODE_ENV'] === 'production' ? '.env.prod' : '.env.local';

dotenv.config({ path: envFile, override: true });

export default defineConfig({
  schema: './src/database/schema/**/*.ts',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env['DATABASE_URL']!,
  },
});
