import "dotenv/config";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { db, pool, adminsTable } from "./index";

async function seed() {
  const username = process.env.SEED_ADMIN_USERNAME ?? "admin";
  const password = process.env.SEED_ADMIN_PASSWORD ?? "admin123";

  const [existing] = await db
    .select()
    .from(adminsTable)
    .where(eq(adminsTable.username, username));

  if (existing) {
    console.log(`Admin user "${username}" already exists — skipping.`);
    return;
  }

  const passwordHash = await bcrypt.hash(password, 10);
  await db.insert(adminsTable).values({ username, passwordHash });

  console.log(`✔ Created admin user "${username}" with password "${password}".`);
  console.log("  Change this password after your first login (Configurações não expõe isso ainda — atualize via novo hash no banco se necessário).");
}

seed()
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await pool.end();
  });
