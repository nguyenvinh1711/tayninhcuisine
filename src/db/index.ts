import { drizzle } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';
import { config } from 'dotenv';

if (process.env.NODE_ENV === "development") {
    config({ path: ".env.local" });
}

// exclamation mark is used to tell typescript that the variable is not null
const sql = neon(process.env.DATABASE_URL!);

// both work
// const db = drizzle(sql, { logger: true });
const db = drizzle({ client: sql });

export { db };
