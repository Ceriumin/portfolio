const { highlight } = require("./highlight");
const { C, PAD, cols, wrapText, indent, rule, clearScreen } = require("./views");

// Truncate a raw string to a visible width (adds an ellipsis). Kept simple —
// the snippets are short, this just guards against the odd long line wrapping
// and breaking the gutter alignment.
function truncate(s, width) {
  return s.length <= width ? s : s.slice(0, width - 1) + "…";
}

// A minimal, line-numbered, syntax-highlighted code block: a dim filename, then
// a thin left gutter with dim line numbers. No frame — just enough structure to
// set the code apart from the prose.
function renderCodeBlock(code, lang, title) {
  const lines = code.replace(/\n+$/, "").split("\n");
  const g = String(lines.length).length; // widest line number
  const inner = Math.max(cols() - PAD.length - 4 - g, 20);

  if (title) console.log(PAD + C.faint(title));

  lines.forEach((raw, i) => {
    const num = String(i + 1).padStart(g);
    console.log(
      PAD + C.faint("│ ") + C.faint(num) + "  " + highlight(truncate(raw, inner), lang)
    );
  });
}

// Box-drawing, arrows and connector glyphs — everything that forms the
// "structure" of an ASCII diagram, as opposed to its labels.
const DIAGRAM_GLYPHS =
  /[─│┌┐└┘├┤┬┴┼╱╲╭╮╰╯═║╔╗╚╝▲▼◀▶►◄→←↑↓↔•·]/;

// Preformatted ASCII art. Unlike prose it is never re-wrapped (that would
// shear the alignment), and unlike a code block it has no line-number gutter.
// The connector glyphs are tinted with the accent so the structure reads at a
// glance while the labels stay quiet — the box glyphs draw the eye, the words
// fill it in.
function renderDiagram(value) {
  for (const raw of value.replace(/\n+$/, "").split("\n")) {
    let out = "";
    let buf = "";
    let glyph = null; // class of the current run: true = glyph, false = label

    const flush = () => {
      if (buf) out += glyph ? C.accentDim(buf) : C.dim(buf);
      buf = "";
    };

    for (const ch of raw) {
      const isGlyph = DIAGRAM_GLYPHS.test(ch);
      if (glyph !== null && isGlyph !== glyph) flush();
      buf += ch;
      glyph = isGlyph;
    }
    flush();

    console.log(PAD + out);
  }
}

// A quiet aside, marked with an accent bar down the left.
function renderNote(value) {
  const width = Math.max(cols() - PAD.length - 2, 24);
  for (const line of wrapText(value, width).split("\n")) {
    console.log(PAD + C.accent("▏ ") + C.faint(line));
  }
}

function renderBlock(block) {
  const width = Math.max(cols() - PAD.length * 2, 30);

  switch (block.type) {
    case "heading":
      console.log();
      console.log(PAD + C.accent(block.value));
      console.log();
      break;

    case "text":
      console.log(indent(C.text(wrapText(block.value, width))));
      console.log();
      break;

    case "list":
      block.items.forEach((item, n) => {
        if (n > 0) console.log(); // breathing room between items
        wrapText(item, width - 3)
          .split("\n")
          .forEach((line, i) => {
            console.log(PAD + (i === 0 ? C.accent("› ") : "  ") + C.text(line));
          });
      });
      console.log();
      break;

    case "note":
      renderNote(block.value);
      console.log();
      break;

    case "code":
      renderCodeBlock(block.value, block.lang, block.title);
      console.log();
      break;

    case "diagram":
      renderDiagram(block.value);
      console.log();
      break;

    default:
      break;
  }
}

function renderPost(post) {
  clearScreen();
  console.log();
  console.log(PAD + C.title(post.title));
  console.log(PAD + C.faint(`${post.date}  ·  ${post.readingTime}`));
  console.log();
  console.log(indent(C.dim(wrapText(post.summary, Math.max(cols() - PAD.length * 2, 30)))));
  console.log(rule());
  console.log();

  for (const block of post.body) renderBlock(block);
}

module.exports = { renderPost, renderCodeBlock };
