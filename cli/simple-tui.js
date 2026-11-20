const fs = require("fs");
const path = require("path");
const readline = require("readline");

const ansi = {
  reset: "\u001b[0m",
  bold: "\u001b[1m",
  dim: "\u001b[2m",
  gray: "\u001b[90m",
  white: "\u001b[37m",
  cyan: "\u001b[96m",
};

function paint(text, color) {
  return `${color}${text}${ansi.reset}`;
}

function loadEntries(sourceName, label) {
  try {
    const entries = JSON.parse(fs.readFileSync(path.join(__dirname, sourceName), "utf8"));
    if (!Array.isArray(entries)) throw new Error("Expected a list.");
    return entries.filter((entry) => entry && typeof entry.title === "string");
  } catch (error) {
    process.stderr.write(`Could not load ${label}: ${error.message}\n`);
    process.exit(1);
  }
}

function wrap(text, width) {
  const words = String(text || "").split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";

  for (const word of words) {
    if (line && line.length + word.length + 1 > width) {
      lines.push(line);
      line = "";
    }
    line += `${line ? " " : ""}${word}`;
  }
  if (line) lines.push(line);
  return lines;
}

function runTui({ source, label, title, metadata, bodyLabel, compact = false }) {
  const entries = loadEntries(source, label);
  const stdin = process.stdin;
  const stdout = process.stdout;
  let selected = 0;
  let closed = false;

  if (!stdin.isTTY || typeof stdin.setRawMode !== "function") {
    stdout.write(`${title}\n\n`);
    if (!entries.length) {
      stdout.write(`No ${label} listed yet.\n`);
    } else {
      for (const entry of entries) {
        stdout.write(compact
          ? `${entry.title}\n  ${metadata(entry)}\n\n`
          : `${entry.title}\n${metadata(entry)}\n\n${entry[bodyLabel] || "Coming soon."}\n\n`);
      }
    }
    return;
  }

  function render() {
    const width = Math.max(40, stdout.columns || 80);
    const height = Math.max(12, stdout.rows || 24);
    const contentWidth = width - 4;
    const rowHeight = compact ? 3 : 1;
    const visibleCount = Math.max(1, Math.floor((height - (compact ? 5 : 7)) / rowHeight));
    const start = Math.max(0, Math.min(selected - visibleCount + 1, entries.length - visibleCount));
    const visible = entries.slice(start, start + visibleCount);
    const lines = [
      compact ? paint(title, `${ansi.bold}${ansi.cyan}`) : title,
      compact ? paint("↑/↓ or j/k to navigate · q or Esc to quit", ansi.dim) : "↑/↓ or j/k to navigate · q or Esc to quit",
      "",
      compact ? paint("BOOKS", ansi.white) : `${" ".repeat(2)}${"ITEMS".padEnd(Math.max(18, Math.floor(contentWidth * 0.38)))}   DETAIL`,
      compact ? paint("─".repeat(contentWidth), ansi.dim) : `${"─".repeat(Math.max(18, Math.floor(contentWidth * 0.38)) + 2)}   ${"─".repeat(contentWidth - Math.max(18, Math.floor(contentWidth * 0.38)) - 3)}`,
    ];

    for (let row = 0; row < visibleCount; row += 1) {
      const item = visible[row];
      const isSelected = item && start + row === selected;
      if (compact) {
        if (item) {
          const titleLine = `${isSelected ? "› " : "  "}${item.title}`.slice(0, contentWidth);
          const metadataLine = `     ${metadata(item)}`.slice(0, contentWidth);
          lines.push(paint(titleLine, isSelected ? `${ansi.bold}${ansi.cyan}` : ansi.white));
          lines.push(paint(metadataLine, ansi.gray));
          lines.push("");
        } else {
          lines.push("", "", "");
        }
      } else {
        const listWidth = Math.max(18, Math.floor(contentWidth * 0.38));
        const detailWidth = contentWidth - listWidth - 3;
        const entry = entries[selected];
        const detailLines = entry
          ? [entry.title, "", metadata(entry), "", ...wrap(entry[bodyLabel] || "Coming soon.", detailWidth)]
          : [`No ${label} listed yet.`];
        const itemText = item ? `${isSelected ? "› " : "  "}${item.title}` : "";
        const detailText = detailLines[row] || "";
        lines.push(`${itemText.slice(0, listWidth).padEnd(listWidth)}   ${detailText.slice(0, detailWidth)}`);
      }
    }

    stdout.write(`\u001b[2J\u001b[H${lines.join("\n")}`);
  }

  function close() {
    if (closed) return;
    closed = true;
    stdin.removeListener("keypress", onKeypress);
    stdout.removeListener("resize", render);
    stdin.setRawMode(false);
    stdout.write("\u001b[0m\u001b[?25h\u001b[2J\u001b[H");
    process.exit(0);
  }

  function onKeypress(_, key = {}) {
    if (key.name === "q" || key.name === "escape" || (key.ctrl && key.name === "c")) {
      close();
      return;
    }
    if (key.name === "up" || key.name === "k") selected = Math.max(0, selected - 1);
    if (key.name === "down" || key.name === "j") {
      selected = Math.min(Math.max(entries.length - 1, 0), selected + 1);
    }
    render();
  }

  // readline parses arrow-key escape sequences before emitting keypress events.
  readline.emitKeypressEvents(stdin);
  stdin.setRawMode(true);
  stdin.setEncoding("utf8");
  stdin.on("keypress", onKeypress);
  stdout.on("resize", render);
  stdout.write("\u001b[?25l");
  render();
}

module.exports = { runTui };
