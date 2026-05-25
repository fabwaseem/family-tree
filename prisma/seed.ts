import "dotenv/config";

import { PrismaPg } from "@prisma/adapter-pg";

import { PrismaClient } from "../generated/prisma/client";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Seeding database...");

  const demoUser = await prisma.user.upsert({
    where: { email: "demo@launchkit.app" },
    update: {},
    create: {
      id: "seed-user-001",
      name: "Demo User",
      email: "demo@launchkit.app",
      emailVerified: true,
    },
  });

  await prisma.account.upsert({
    where: { id: "seed-account-001" },
    update: {},
    create: {
      id: "seed-account-001",
      accountId: demoUser.id,
      providerId: "credential",
      userId: demoUser.id,
      // "password123" hashed — for demo purposes only.
      // Better Auth will hash passwords at runtime; this is a pre-hashed placeholder.
      password: "$2b$10$abcdefghijklmnopqrstuuABCDEFGHIJKLMNOPQRSTUVWXYZ012345",
    },
  });

  console.log(`  Created demo user: ${demoUser.email}`);
  console.log("\nSeed complete.");
  console.log(
    "Note: The demo password hash is a placeholder. Register via the UI or use forgot-password to set a real one.",
  );
}

main()
  .catch((e) => {
    console.error("Seed failed:", e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
