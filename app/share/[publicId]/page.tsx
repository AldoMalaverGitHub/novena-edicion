import { notFound } from "next/navigation";
import { generateHTML } from "@tiptap/html/server";
import { getNoteByPublicId } from "@/lib/notes";
import { noteEditorExtensions } from "@/features/notes/tiptap-extensions";

export default async function SharedNotePage({
  params,
}: {
  params: Promise<{ publicId: string }>;
}) {
  const { publicId } = await params;
  const note = getNoteByPublicId(publicId);
  if (!note) notFound();

  const html = generateHTML(JSON.parse(note.content_json), noteEditorExtensions);

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-4 px-6 py-8">
      <span className="w-fit rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">
        Nota pública
      </span>
      <h1 className="text-2xl font-bold text-gray-900">
        {note.title || "Sin título"}
      </h1>
      <div
        className="prose prose-sm max-w-none"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </main>
  );
}
