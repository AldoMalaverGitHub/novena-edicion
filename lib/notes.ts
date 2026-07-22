import { db } from "@/db/client";
import { randomUUID } from "node:crypto";

export type Note = {
  id: string;
  user_id: string;
  title: string | null;
  content_json: string;
  is_public: number;
  public_id: string | null;
  created_at: string;
  updated_at: string;
};

const now = () => new Date().toISOString();

export function listNotesByUser(userId: string): Note[] {
  return db
    .query<Note, [string]>(
      `SELECT * FROM notes WHERE user_id = ? ORDER BY updated_at DESC`
    )
    .all(userId);
}

export function getNoteById(id: string, userId: string): Note | null {
  return (
    db
      .query<Note, [string, string]>(
        `SELECT * FROM notes WHERE id = ? AND user_id = ?`
      )
      .get(id, userId) ?? null
  );
}

export function getNoteByPublicId(publicId: string): Note | null {
  return (
    db
      .query<Note, [string]>(
        `SELECT * FROM notes WHERE public_id = ? AND is_public = 1`
      )
      .get(publicId) ?? null
  );
}

export function createNote(
  userId: string,
  data: { title?: string | null; contentJson: string }
): Note {
  const id = randomUUID();
  const timestamp = now();

  db.query(
    `INSERT INTO notes (id, user_id, title, content_json, is_public, public_id, created_at, updated_at)
     VALUES (?, ?, ?, ?, 0, NULL, ?, ?)`
  ).run(id, userId, data.title ?? null, data.contentJson, timestamp, timestamp);

  return getNoteById(id, userId) as Note;
}

export function updateNote(
  id: string,
  userId: string,
  data: { title?: string | null; contentJson?: string }
): Note | null {
  const existing = getNoteById(id, userId);
  if (!existing) return null;

  const title = data.title !== undefined ? data.title : existing.title;
  const contentJson =
    data.contentJson !== undefined ? data.contentJson : existing.content_json;

  db.query(
    `UPDATE notes SET title = ?, content_json = ?, updated_at = ? WHERE id = ? AND user_id = ?`
  ).run(title, contentJson, now(), id, userId);

  return getNoteById(id, userId);
}

export function deleteNote(id: string, userId: string): boolean {
  const result = db
    .query(`DELETE FROM notes WHERE id = ? AND user_id = ?`)
    .run(id, userId);
  return result.changes > 0;
}

export function setNotePublic(
  id: string,
  userId: string,
  isPublic: boolean
): Note | null {
  const existing = getNoteById(id, userId);
  if (!existing) return null;

  if (isPublic) {
    const publicId = existing.public_id ?? randomUUID();
    db.query(
      `UPDATE notes SET is_public = 1, public_id = ?, updated_at = ? WHERE id = ? AND user_id = ?`
    ).run(publicId, now(), id, userId);
  } else {
    db.query(
      `UPDATE notes SET is_public = 0, updated_at = ? WHERE id = ? AND user_id = ?`
    ).run(now(), id, userId);
  }

  return getNoteById(id, userId);
}
