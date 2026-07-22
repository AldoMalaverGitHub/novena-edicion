import { betterAuth } from "better-auth";
import { SqliteDialect } from "kysely";
import { db } from "@/db/client";
import { BunSqliteDatabase } from "@/db/bun-sqlite-dialect";

export const auth = betterAuth({
  database: {
    dialect: new SqliteDialect({ database: new BunSqliteDatabase(db) }),
    type: "sqlite",
  },
  emailAndPassword: {
    enabled: true,
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7,
  },
});
