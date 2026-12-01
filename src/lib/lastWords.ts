/** Splits off the last `count` words so a pen mark can sit under them. */
export function lastWords(text: string, count = 1): [string, string] {
  const tail = text.split(" ").slice(-count).join(" ");
  return [text.slice(0, text.length - tail.length), tail];
}
