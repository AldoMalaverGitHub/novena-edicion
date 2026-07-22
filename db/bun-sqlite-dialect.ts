import type { Database, Statement } from "bun:sqlite";
import type { SqliteDatabase, SqliteStatement } from "kysely";

/**
 * Kysely's SqliteDialect expects a `better-sqlite3`-shaped Database where
 * statement methods take a single array of parameters. Bun's Statement
 * methods take spread parameters instead, so this wraps a bun:sqlite
 * Database to satisfy Kysely's SqliteDatabase interface.
 */
export class BunSqliteDatabase implements SqliteDatabase {
  #db: Database;

  constructor(db: Database) {
    this.#db = db;
  }

  close(): void {
    this.#db.close();
  }

  prepare(sql: string): SqliteStatement {
    const stmt: Statement = this.#db.prepare(sql);
    const isReader = stmt.columnNames.length > 0;

    return {
      reader: isReader,
      all(parameters: ReadonlyArray<unknown>) {
        return stmt.all(...(parameters as unknown[]));
      },
      run(parameters: ReadonlyArray<unknown>) {
        const result = stmt.run(...(parameters as unknown[]));
        return {
          changes: result.changes,
          lastInsertRowid: result.lastInsertRowid,
        };
      },
      *iterate(parameters: ReadonlyArray<unknown>) {
        yield* stmt.iterate(...(parameters as unknown[]));
      },
    };
  }
}
