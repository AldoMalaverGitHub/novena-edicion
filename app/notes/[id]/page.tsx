import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { getNoteById } from "@/lib/notes";
import { NoteEditForm } from "@/features/notes/NoteEditForm";

export default async function NotePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const { id } = await params;
  const note = getNoteById(id, user.id);
  if (!note) redirect("/dashboard");

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-4 px-6 py-8">
      <NoteEditForm note={note} />
    </main>
  );
}
