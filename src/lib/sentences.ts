/** Splits a heading into its sentences so each can sit on its own line. */
export function sentences(text: string) {
  return text.match(/[^.?!]+[.?!]+|[^.?!]+$/g)?.map((s) => s.trim()) ?? [text];
}
