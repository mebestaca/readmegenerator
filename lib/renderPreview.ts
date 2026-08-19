// The markdown we generate is mostly raw HTML tags (h1, p, img, a) with a
// handful of plain markdown constructs mixed in (bullet lists, ### headers,
// **bold**, and a bare paragraph for the bio). This converts that mix into
// HTML so it can be rendered for a visual check — mainly so broken images
// are actually visible as broken images, not just inert text.
export function readmeToHtml(markdown: string): string {
  const lines = markdown.split("\n");
  const out: string[] = [];
  let inList = false;

  const closeList = () => {
    if (inList) {
      out.push("</ul>");
      inList = false;
    }
  };

  const inlineFormat = (text: string) =>
    text.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

  for (const raw of lines) {
    const line = raw.trim();

    if (line === "") {
      closeList();
      continue;
    }
    if (line === "---") {
      closeList();
      out.push('<hr class="my-4 border-border-muted" />');
      continue;
    }
    if (line.startsWith("### ")) {
      closeList();
      out.push(`<h3 class="mt-5 mb-2 text-base font-semibold">${inlineFormat(line.slice(4))}</h3>`);
      continue;
    }
    if (line.startsWith("- ")) {
      if (!inList) {
        out.push('<ul class="my-2 list-disc space-y-1 pl-5">');
        inList = true;
      }
      out.push(`<li>${inlineFormat(line.slice(2))}</li>`);
      continue;
    }
    if (line.startsWith("<")) {
      closeList();
      out.push(line);
      continue;
    }
    // Bare paragraph text (e.g. the bio line)
    closeList();
    out.push(`<p class="my-2">${inlineFormat(line)}</p>`);
  }
  closeList();
  return out.join("\n");
}
