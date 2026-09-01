// A small, purpose-built Markdown parser. It only understands the handful of
// constructs the content files use — frontmatter, key/value sections, and the
// block types the blog renderer knows about (heading, text, list, note, code).
// Kept deliberately tiny so the content stays easy to author without pulling a
// full CommonMark implementation into the browser bundle.

// Split `---` frontmatter off the top, returning the parsed keys and the body.
function parseFrontmatter(md) {
  const match = md.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) return { data: {}, body: md.trim() };

  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const i = line.indexOf(":");
    if (i === -1) continue;
    const key = line.slice(0, i).trim();
    let value = line.slice(i + 1).trim();
    if (value === "true") value = true;
    else if (value === "false") value = false;
    data[key] = value;
  }

  return { data, body: md.slice(match[0].length).trim() };
}

// Parse a body of "# heading" sections, each a list of "- key: value" pairs,
// into { heading: [[key, value], ...] }. Used for the profile tables.
function parseSections(body) {
  const sections = {};
  let current = null;

  for (const line of body.split(/\r?\n/)) {
    const heading = line.match(/^#\s+(.+)/);
    if (heading) {
      current = heading[1].trim().toLowerCase();
      sections[current] = [];
      continue;
    }

    const item = line.match(/^-\s+(.+?):\s*(.*)$/);
    if (item && current) sections[current].push([item[1].trim(), item[2].trim()]);
  }

  return sections;
}

// Parse a Markdown body into renderable blocks. Recognises fenced code (with an
// optional `title=` in the info string), ## headings, > notes, - lists, and
// paragraphs. Blank lines separate paragraphs.
function parseBlocks(body) {
  const lines = body.split(/\r?\n/);
  const blocks = [];
  let i = 0;

  const flushText = (buf) => {
    const text = buf.join(" ").trim();
    if (text) blocks.push({ type: "text", value: text });
  };

  let text = [];

  while (i < lines.length) {
    const line = lines[i];

    // Fenced code block.
    const fence = line.match(/^```(\S*)\s*(?:title=(\S+))?/);
    if (fence) {
      flushText(text);
      text = [];
      const lang = fence[1] || "";
      const title = fence[2];
      const code = [];
      i++;
      while (i < lines.length && !/^```/.test(lines[i])) code.push(lines[i++]);
      i++; // skip closing fence
      // `diagram` is preformatted ASCII art: render it monospace and unwrapped,
      // with no line-number gutter (see blog.renderDiagram). Everything else is
      // a normal, line-numbered, syntax-highlighted code block.
      if (lang === "diagram") blocks.push({ type: "diagram", value: code.join("\n") });
      else blocks.push({ type: "code", lang, title, value: code.join("\n") });
      continue;
    }

    // Heading.
    const heading = line.match(/^#{1,6}\s+(.+)/);
    if (heading) {
      flushText(text);
      text = [];
      blocks.push({ type: "heading", value: heading[1].trim() });
      i++;
      continue;
    }

    // Blockquote note (consecutive `>` lines).
    if (/^>\s?/.test(line)) {
      flushText(text);
      text = [];
      const note = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) {
        note.push(lines[i].replace(/^>\s?/, ""));
        i++;
      }
      blocks.push({ type: "note", value: note.join(" ").trim() });
      continue;
    }

    // List (consecutive `-` lines).
    if (/^[-*]\s+/.test(line)) {
      flushText(text);
      text = [];
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^[-*]\s+/, "").trim());
        i++;
      }
      blocks.push({ type: "list", items });
      continue;
    }

    // Blank line ends a paragraph.
    if (line.trim() === "") {
      flushText(text);
      text = [];
      i++;
      continue;
    }

    text.push(line.trim());
    i++;
  }

  flushText(text);
  return blocks;
}

module.exports = { parseFrontmatter, parseSections, parseBlocks };
