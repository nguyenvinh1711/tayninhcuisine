import { defineConfig } from "drizzle-kit";
import { config } from "dotenv";

config();

export default defineConfig({
    schema: "./src/db/schema.ts",
    out: "./src/db/migrations",
    dialect: "postgresql",
    dbCredentials: {
        url: process.env.DATABASE_URL! || "postgresql://tayninhcuisine_owner:npg_GcOHWdU98Qhe@ep-proud-thunder-a1do7tfx-pooler.ap-southeast-1.aws.neon.tech/tayninhcuisine?sslmode=require",
        // host: process.env.DATABASE_HOST!,
        // port: parseInt(process.env.DATABASE_PORT!),
        // user: process.env.DATABASE_USER!,
        // password: process.env.DATABASE_PASSWORD!,
        // database: process.env.DATABASE_NAME!,
    }
})