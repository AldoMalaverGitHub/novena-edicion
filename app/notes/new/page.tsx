"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { NotesEditor } from "@/features/notes/Editor";

const EMPTY_DOC = { type: "doc", content: [{ type: "paragraph" }] };

export default function NewNotePage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState<unknown>(EMPTY_DOC);
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    setSaving(true);
    const response = await fetch("/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, contentJson: content }),
    });
    const { note } = await response.json();
    router.push(`/notes/${note.id}`);
    router.refresh();
  }

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-4 px-6 py-8">
      <input
        type="text"
        placeholder="Título (opcional)"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        className="w-full border-none text-2xl font-bold text-gray-900 outline-none placeholder:text-gray-400"
      />

      <NotesEditor content={content} onChange={setContent} />

      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="rounded-md bg-gray-900 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-700 disabled:opacity-50"
        >
          {saving ? "Guardando..." : "Guardar nota"}
        </button>
      </div>
    </main>
  );
}
