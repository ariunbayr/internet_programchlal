import { readFileSync } from "node:fs";
import dotenv from "dotenv";
import pg from "pg";


dotenv.config({ path: ".env.local" });

const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
try {
  await client.connect();
  await client.query(readFileSync("database/schema.sql", "utf8"));
  console.log("OK: users хүснэгт бэлэн боллоо.");
} catch (err) {
  console.error("DB init алдаа:", err.message);
  process.exitCode = 1;
} finally {
  await client.end();
}
