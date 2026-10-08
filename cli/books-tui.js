const fs = require("fs");
const path = require("path");

const mode = process.argv[2] === "blog" ? "blog" : "books";
const config = mode === "blog"
  ? {
      source: "blog.json",
      title: " MY BLOG ",
      listHeading: "POSTS",
      detailHeading: "ARTICLE",
      empty: ["No posts are listed yet.", "Add posts to blog.json", "to populate this panel."],
    }
  : {
      source: "books.json",
      title: " MY BOOKS · COUNTING FROM 2026 ",
      listHeading: "READING LIST",
      detailHeading: "REVIEW",
      empty: ["No books are listed yet.", "Add books to books.json", "to populate this panel."],
    };
const source = path.join(__dirname, config.source);
let books;

try {
  books = JSON.parse(fs.readFileSync(source, "utf8"));
  if (!Array.isArray(books)) throw new Error("Expected a list of books.");
} catch (error) {
  process.stderr.write(`Could not load the reading list: ${error.message}\n`);
  process.exit(1);
}

books = books.filter((book) => book && typeof book.title === "string");
let selected = 0;
let active = false;
const stdin = process.stdin;
const stdout = process.stdout;

function wrap(text, width) {
  const words = String(text || "").split(/\s+/);
  const lines = [];
  let line = "";

  for (const word of words) {
    if (!word) continue;
    if (line && line.length + word.length + 1 > width) {
      lines.push(line);
      line = "";
    }
    line += (line ? " " : "") + word;
  }
  if (line) lines.push(line);
  return lines;
}

function render() {
  const width = Math.max(40, stdout.columns || 80);
  const height = Math.max(12, stdout.rows || 24);
  const title = config.title;
  const help = "↑/↓ navigate   q / esc back";
  const innerWidth = width - 4;
  const detailWidth = Math.floor(innerWidth * 0.56);
  const listWidth = innerWidth - detailWidth - 3;
  const lines = [
    "┌" + "─".repeat(width - 2) + "┐",
    "│" + title.padEnd(width - 2) + "│",
    "│" + help.padEnd(width - 2) + "│",
    "├" + "─".repeat(listWidth + 2) + "┬" + "─".repeat(detailWidth + 2) + "┤",
    "│ " + config.listHeading.padEnd(listWidth) + " │ " + config.detailHeading.padEnd(detailWidth) + " │",
    "├" + "─".repeat(listWidth + 2) + "┼" + "─".repeat(detailWidth + 2) + "┤",
  ];

  const bodyRows = Math.max(1, height - 9);
  const start = Math.max(0, Math.min(selected - bodyRows + 1, books.length - bodyRows));
  const visibleBooks = books.slice(start, start + bodyRows);
  const chosen = books[selected];
  const detailLines = chosen
    ? mode === "blog"
      ? [
          ...wrap(chosen.title, detailWidth),
          "",
          ...wrap(`Published: ${chosen.date || "Not published"}`, detailWidth),
          "",
          ...wrap(chosen.body || "Post coming soon.", detailWidth),
        ]
      : [
        ...wrap(chosen.title, detailWidth),
        ...(chosen.author ? ["", ...wrap(`by ${chosen.author}`, detailWidth)] : []),
        "",
        ...wrap(`Date read: ${chosen.dateRead || "Not recorded"}`, detailWidth),
        ...(chosen.rating ? ["", `Rating: ${chosen.rating}`] : []),
        "",
        ...wrap(chosen.review || "Review coming soon.", detailWidth),
      ]
    : config.empty;

  for (let row = 0; row < bodyRows; row += 1) {
    const book = visibleBooks[row];
    const name = book ? book.title : "";
    const pointer = book && start + row === selected ? "› " : "  ";
    const bookLabel = (pointer + name).slice(0, listWidth).padEnd(listWidth);
    const detail = (detailLines[row] || "").slice(0, detailWidth).padEnd(detailWidth);
    const selectedStyle = book && start + row === selected ? "\u001b[7m" : "";
    lines.push(`│ ${selectedStyle}${bookLabel}\u001b[0m │ ${detail} │`);
  }

  lines.push("└" + "─".repeat(listWidth + 2) + "┴" + "─".repeat(detailWidth + 2) + "┘");
  stdout.write("\u001b[2J\u001b[H" + lines.join("\n"));
}

function close() {
  if (active && typeof stdin.setRawMode === "function") stdin.setRawMode(false);
  stdin.removeListener("data", onInput);
  stdout.removeListener("resize", render);
  stdout.write("\u001b[0m\u001b[?25h\u001b[2J\u001b[H");
  process.exit(0);
}

function onInput(key) {
  if (key === "q" || key === "Q" || key === "\u0003" || key === "\u001b") {
    close();
    return;
  }

  if (key === "\u001b[A" || key === "k") selected = Math.max(0, selected - 1);
  else if (key === "\u001b[B" || key === "j") selected = Math.min(Math.max(books.length - 1, 0), selected + 1);
  render();
}

if (!stdin.isTTY || typeof stdin.setRawMode !== "function") {
  process.stdout.write(`${mode === "blog" ? "Blog posts" : "Book reviews"}\n-------------\n`);
  if (books.length) {
    for (const entry of books) {
      const metadata = mode === "blog"
        ? entry.date || "Not published"
        : [entry.author, entry.dateRead || "Not recorded", entry.rating ? `Rating: ${entry.rating}` : ""].filter(Boolean).join(" · ");
      const text = mode === "blog" ? entry.body : entry.review;
      process.stdout.write(`\n${entry.title}${metadata ? ` — ${metadata}` : ""}\n${text || (mode === "blog" ? "Post coming soon." : "Review coming soon.")}\n`);
    }
  } else {
    process.stdout.write(`${config.empty.join(" ")}\n`);
  }
  process.exit(0);
} else {
  active = true;
  stdin.setRawMode(true);
  stdin.setEncoding("utf8");
  stdin.on("data", onInput);
  stdout.on("resize", render);
  stdout.write("\u001b[?25l");
  render();
}
