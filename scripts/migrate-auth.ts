import { getMigrations } from "better-auth/db/migration";
import { auth } from "@/lib/auth";

const { runMigrations, toBeAdded, toBeCreated } = await getMigrations(auth.options);

if (toBeAdded.length === 0 && toBeCreated.length === 0) {
  console.log("better-auth: no pending migrations.");
} else {
  await runMigrations();
  console.log("better-auth: migrations applied.");
}

process.exit(0);
