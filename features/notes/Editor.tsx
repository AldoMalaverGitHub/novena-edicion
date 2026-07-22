"use client";

import { useEditor, EditorContent, type Editor } from "@tiptap/react";
import { useEffect } from "react";
import { noteEditorExtensions } from "./tiptap-extensions";

type NotesEditorProps = {
  content: unknown;
  onChange: (json: unknown) => void;
  editable?: boolean;
};

const EMPTY_DOC = { type: "doc", content: [{ type: "paragraph" }] };

export function NotesEditor({ content, onChange, editable = true }: NotesEditorProps) {
  const editor = useEditor({
    immediatelyRender: false,
    editable,
    extensions: noteEditorExtensions,
    content: content ?? EMPTY_DOC,
    onUpdate: ({ editor }) => {
      onChange(editor.getJSON());
    },
  });

  useEffect(() => {
    return () => editor?.destroy();
  }, [editor]);

  if (!editor) return null;

  return (
    <div className="flex flex-col gap-2">
      {editable && <Toolbar editor={editor} />}
      <EditorContent
        editor={editor}
        className="min-h-[300px] rounded-md border border-gray-300 bg-white px-4 py-3 prose prose-sm max-w-none focus:outline-none"
      />
    </div>
  );
}

function Toolbar({ editor }: { editor: Editor }) {
  const buttons: Array<{
    label: string;
    isActive: boolean;
    onClick: () => void;
  }> = [
    {
      label: "P",
      isActive: editor.isActive("paragraph"),
      onClick: () => editor.chain().focus().setParagraph().run(),
    },
    {
      label: "H1",
      isActive: editor.isActive("heading", { level: 1 }),
      onClick: () => editor.chain().focus().toggleHeading({ level: 1 }).run(),
    },
    {
      label: "H2",
      isActive: editor.isActive("heading", { level: 2 }),
      onClick: () => editor.chain().focus().toggleHeading({ level: 2 }).run(),
    },
    {
      label: "H3",
      isActive: editor.isActive("heading", { level: 3 }),
      onClick: () => editor.chain().focus().toggleHeading({ level: 3 }).run(),
    },
    {
      label: "B",
      isActive: editor.isActive("bold"),
      onClick: () => editor.chain().focus().toggleBold().run(),
    },
    {
      label: "I",
      isActive: editor.isActive("italic"),
      onClick: () => editor.chain().focus().toggleItalic().run(),
    },
    {
      label: "Code",
      isActive: editor.isActive("code"),
      onClick: () => editor.chain().focus().toggleCode().run(),
    },
    {
      label: "{ }",
      isActive: editor.isActive("codeBlock"),
      onClick: () => editor.chain().focus().toggleCodeBlock().run(),
    },
    {
      label: "List",
      isActive: editor.isActive("bulletList"),
      onClick: () => editor.chain().focus().toggleBulletList().run(),
    },
    {
      label: "HR",
      isActive: false,
      onClick: () => editor.chain().focus().setHorizontalRule().run(),
    },
  ];

  return (
    <div className="flex flex-wrap gap-1 rounded-md border border-gray-200 bg-gray-50 p-1">
      {buttons.map((button) => (
        <button
          key={button.label}
          type="button"
          onClick={button.onClick}
          className={`rounded px-2 py-1 text-sm font-medium ${
            button.isActive
              ? "bg-gray-900 text-white"
              : "text-gray-700 hover:bg-gray-200"
          }`}
        >
          {button.label}
        </button>
      ))}
    </div>
  );
}
