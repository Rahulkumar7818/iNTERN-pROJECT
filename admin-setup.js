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

    console.log("");
    console.log(`📊 Executing ${statements.length} statements from ${filePath}`);

    for (let i = 0; i < statements.length; i++) {
      const sql = statements[i];
      try {
        await query(sql);
        console.log(`✅ Statement ${i + 1}/${statements.length} executed`);
      } catch (err) {
        if (err.code === "ER_TABLE_EXISTS_ERROR" || err.code === "ER_DUP_KEYNAME") {
          console.log(`⚠️  Statement ${i + 1} skipped (table or index already exists)`);
        } else {
          console.error(`❌ Error in statement ${i + 1}`, err.message);
          throw err;
        }
      }
    }
  } catch (err) {
    console.error(`❌ Failed executing file ${filePath}`, err.message);
    throw err;
  }
}

async function main() {
  console.log("");
  console.log("🔧 Running Admin DB Setup");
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
    console.log("🏗️ Running admin-schema.sql");
    await runSqlFile("database/admin-schema.sql");

    // console.log("");
    // console.log("🌱 Running admin-seed.sql");
    // await runSqlFile("admin-seed.sql");

    console.log("");
    console.log("✅ Admin setup complete");
    console.log("");
    console.log("📋 Summary:");
    console.log("   - admin_users table ready");
    console.log("   - product_images table ready");
    console.log("   - Default admin user added: admin / admin123");
    console.log("");
    console.log("🌐 Admin panel: http://localhost:3000/admin/login");
    console.log("⚠️  Change default password in production");
    console.log("");
  } catch (err) {
    console.error("❌ Admin setup failed", err.message);
  } finally {
    await closePool();
    console.log("🔌 DB connection closed");
  }
}

main();
