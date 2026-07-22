"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Note } from "@/lib/notes";

export function NotesGrid({ notes }: { notes: Note[] }) {
  const router = useRouter();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function handleDelete(id: string) {
    if (!window.confirm("¿Eliminar esta nota permanentemente?")) return;

    setDeletingId(id);
    await fetch(`/api/notes/${id}`, { method: "DELETE" });
    setDeletingId(null);
    router.refresh();
  }

  if (notes.length === 0) {
    return (
      <p className="text-gray-600">
        Aún no tienes notas.{" "}
        <Link href="/notes/new" className="font-medium text-gray-900 underline">
          Crea la primera
        </Link>
        .
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {notes.map((note) => (
        <div
          key={note.id}
          className="flex flex-col justify-between gap-3 rounded-lg border border-gray-200 p-4 hover:border-gray-400"
        >
          <Link href={`/notes/${note.id}`} className="flex flex-col gap-2">
            <h2 className="font-semibold text-gray-900">
              {note.title || "Sin título"}
            </h2>
            <p className="text-xs text-gray-500">
              Actualizada el {new Date(note.updated_at).toLocaleString()}
            </p>
            <span
              className={`inline-block w-fit rounded-full px-2 py-0.5 text-xs font-medium ${
                note.is_public
                  ? "bg-green-100 text-green-700"
                  : "bg-gray-100 text-gray-700"
              }`}
            >
              {note.is_public ? "Pública" : "Privada"}
            </span>
          </Link>

          <button
            type="button"
            onClick={() => handleDelete(note.id)}
            disabled={deletingId === note.id}
            className="self-end text-xs font-medium text-red-600 hover:underline disabled:opacity-50"
          >
            Eliminar
          </button>
        </div>
      ))}
    </div>
  );
}
