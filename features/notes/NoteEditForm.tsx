"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { NotesEditor } from "@/features/notes/Editor";
import type { Note } from "@/lib/notes";

export function NoteEditForm({ note }: { note: Note }) {
  const router = useRouter();
  const [title, setTitle] = useState(note.title ?? "");
  const [content, setContent] = useState<unknown>(JSON.parse(note.content_json));
  const [isPublic, setIsPublic] = useState(Boolean(note.is_public));
  const [publicId, setPublicId] = useState(note.public_id);
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    setSaving(true);
    await fetch(`/api/notes/${note.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, contentJson: content }),
    });
    setSaving(false);
    router.refresh();
  }

  async function handleTogglePublic() {
    const nextValue = !isPublic;
    const response = await fetch(`/api/notes/${note.id}/share`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isPublic: nextValue }),
    });
    const { note: updated } = await response.json();
    setIsPublic(Boolean(updated.is_public));
    setPublicId(updated.public_id);
  }

  async function handleDelete() {
    if (!window.confirm("¿Eliminar esta nota permanentemente?")) return;
    await fetch(`/api/notes/${note.id}`, { method: "DELETE" });
    router.push("/dashboard");
    router.refresh();
  }

  const shareUrl =
    typeof window !== "undefined" && publicId
      ? `${window.location.origin}/share/${publicId}`
      : publicId
        ? `/share/${publicId}`
        : null;

  return (
    <div className="flex flex-col gap-4">
      <input
        type="text"
        placeholder="Título (opcional)"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        className="w-full border-none text-2xl font-bold text-gray-900 outline-none placeholder:text-gray-400"
      />

      <NotesEditor content={content} onChange={setContent} />

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 pt-4">
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              checked={isPublic}
              onChange={handleTogglePublic}
              className="h-4 w-4"
            />
            Nota pública
          </label>

          {isPublic && shareUrl && (
            <a
              href={shareUrl.startsWith("http") ? shareUrl : undefined}
              className="text-sm text-blue-600 underline"
            >
              {shareUrl}
            </a>
          )}
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleDelete}
            className="rounded-md px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
          >
            Eliminar
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="rounded-md bg-gray-900 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-700 disabled:opacity-50"
          >
            {saving ? "Guardando..." : "Guardar cambios"}
          </button>
        </div>
      </div>
    </div>
  );
}
