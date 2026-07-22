import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { listNotesByUser } from "@/lib/notes";
import { NotesGrid } from "@/features/notes/NotesGrid";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const notes = listNotesByUser(user.id);

  return (
    <main className="flex flex-1 flex-col gap-6 px-6 py-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Mis notas</h1>
        <Link
          href="/notes/new"
          className="rounded-md bg-gray-900 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-700"
        >
          Nueva nota
        </Link>
      </div>

      <NotesGrid notes={notes} />
    </main>
  );
}
