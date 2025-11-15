import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { query, getPool, closePool } from "./lib/db.js";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function runSqlFile(filePath) {
  try {
    const fullPath = path.join(__dirname, filePath);

    const sqlContent = fs.readFileSync(fullPath, "utf8");

    const statements = sqlContent
      .split(";")
      .map(s => s.trim())
      .filter(s => s.length > 0);

    let count = 0;

    for (const sql of statements) {
      await query(sql);
      count++;
    }

    console.log("Executed", count, "queries from", filePath);
  } catch (err) {
    console.error("Error while running", filePath, err.message);
    throw err;
  }
}

async function main() {
  console.log("");
  console.log("Running database setup using Node...");
  console.log("");

  try {
    await getPool();
    console.log("Connected to MySQL");
  } catch (err) {
    console.error("Connection failed", err.message);
    process.exit(1);
  }

  try {
    console.log("");
    console.log("Running schema.sql");
    await runSqlFile("database/schema.sql");

    console.log("");
    console.log("Running seed.sql");
    await runSqlFile("database/seed.sql");

    console.log("");
    console.log("Setup completed");
  } catch (err) {
    console.error("Setup failed", err.message);
  } finally {
    await closePool();
  }
}

main();
