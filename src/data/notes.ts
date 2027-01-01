// Editor's notes shown on tool pages, written by the site owner from real experience.
//
// HOW TO ADD ONE: copy the example below, remove the leading //, change the tool slug (the last part of
// the tool page address, e.g. /tools/claude -> claude), and write your own text.
//
// RULES (so the site stays honest):
//  - Only write what you personally used or know. If you did not use the tool, set handsOn to false and
//    write only what you can stand behind (for example, something you confirmed on its official pages).
//  - handsOn: true shows "From the editor's own use". handsOn: false shows a plain "Editor's note".
//  - Do not copy text from other sites and do not make claims you cannot back up.
//  - date: the month you wrote or last checked the note.
//
// No note = nothing is shown on that tool page.

export type EditorNote = {
  text: string;
  handsOn: boolean;
  date: string;
};

export const editorNotes: Record<string, EditorNote> = {
  // claude: {
  //   text: "I used the free plan for two weeks for summarizing PDFs. The usage limit ran out faster than I expected on long files.",
  //   handsOn: true,
  //   date: "January 2027",
  // },
};
