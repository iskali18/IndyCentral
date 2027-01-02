// Splits an event's description into what its page shows. Every line is a
// paragraph, except lines starting with "- ", which are list items. A line
// directly above a list, with no blank line between, is that list's heading:
//
//   A candlelit concert by a string quartet.
//
//   Sample set list
//   - First song
//   - Second song
export type DescriptionBlock =
  | { kind: "paragraph"; text: string }
  | { kind: "list"; heading?: string; items: string[] };

const LIST_ITEM = /^[-•]\s+/;

export function descriptionBlocks(description: string): DescriptionBlock[] {
  const blocks: DescriptionBlock[] = [];
  let previousLine = "";

  for (const line of description.split("\n").map((l) => l.trim())) {
    const last = blocks[blocks.length - 1];
    if (LIST_ITEM.test(line)) {
      const text = line.replace(LIST_ITEM, "");
      if (last?.kind === "list") {
        last.items.push(text);
      } else if (last?.kind === "paragraph" && previousLine) {
        blocks[blocks.length - 1] = { kind: "list", heading: last.text.replace(/:$/, ""), items: [text] };
      } else {
        blocks.push({ kind: "list", items: [text] });
      }
    } else if (line) {
      blocks.push({ kind: "paragraph", text: line });
    }
    previousLine = line;
  }
  return blocks;
}

// The opening paragraph: what the homepage card and search results use.
export function descriptionOpening(description: string): string {
  const first = descriptionBlocks(description).find((block) => block.kind === "paragraph");
  return first?.kind === "paragraph" ? first.text : "";
}
