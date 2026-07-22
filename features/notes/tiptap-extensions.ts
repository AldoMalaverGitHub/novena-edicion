import StarterKit from "@tiptap/starter-kit";

export const noteEditorExtensions = [
  StarterKit.configure({
    heading: { levels: [1, 2, 3] },
    blockquote: false,
    strike: false,
    orderedList: false,
  }),
];
