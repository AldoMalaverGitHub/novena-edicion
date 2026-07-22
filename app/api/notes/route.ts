import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/session";
import { createNote, listNotesByUser } from "@/lib/notes";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const notes = listNotesByUser(user.id);
  return NextResponse.json({ notes });
}

export async function POST(request: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const contentJson =
    typeof body.contentJson === "string"
      ? body.contentJson
      : JSON.stringify(body.contentJson ?? { type: "doc", content: [] });

  const note = createNote(user.id, {
    title: body.title ?? null,
    contentJson,
  });

  return NextResponse.json({ note }, { status: 201 });
}
