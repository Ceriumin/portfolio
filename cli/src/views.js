const chalk = require("chalk");
const figlet = require("figlet");
const Table = require("cli-table3");
const { PROFILE, ABOUT } = require("./content");

// A restrained palette: one cool accent, soft phosphor white for text, and two
// weights of gray for everything secondary. Kept in one place so the whole UI
// reads as a single, quiet, deliberate surface.
const C = {
  accent: (s) => chalk.cyan(s),
  accentDim: (s) => chalk.cyan.dim(s),
  title: (s) => chalk.bold.white(s),
  text: (s) => chalk.white(s),
  dim: (s) => chalk.gray(s),
  faint: (s) => chalk.gray.dim(s),
  star: (s) => chalk.yellow(s),
};

const PAD = "  ";

// Fill the terminal: content tracks the real column count, no fixed cap, so it
// spans the full width of the page.
function cols() {
  return process.stdout.columns || 80;
}

// A compact ASCII wordmark for the home screen. Prefers small fonts and falls
// back to bold text if even those don't fit.
function fitBanner(name, fonts = ["Small", "Mini"]) {
  const width = process.stdout.columns || 80;

  for (const font of fonts) {
    const art = figlet.textSync(name, { font });
    const w = Math.max(...art.split("\n").map((line) => line.length));
    if (w <= width - 2) return art.replace(/\s+$/, "");
  }

  return chalk.bold(name);
}

// Wrap plain text to a width, one paragraph per blank-line-separated block.
function wrapText(body, width) {
  return body
    .split(/\n{2,}/)
    .map((para) => {
      const lines = [];
      let line = "";

      for (const word of para.split(/\s+/).filter(Boolean)) {
        if (line && (line + " " + word).length > width) {
          lines.push(line);
          line = word;
        } else {
          line = line ? `${line} ${word}` : word;
        }
      }

      if (line) lines.push(line);
      return lines.join("\n");
    })
    .join("\n\n");
}

// Prefix every line of a block with a fixed indent.
function indent(text, pad = PAD) {
  return text
    .split("\n")
    .map((line) => pad + line)
    .join("\n");
}

// Aligned key/value rows, no borders — the closest thing to plain terminal
// output cli-table3 will give us.
function table(rows) {
  const t = new Table({
    chars: { top: "", "top-mid": "", "top-left": "", "top-right": "", bottom: "", "bottom-mid": "", "bottom-left": "", "bottom-right": "", left: "", "left-mid": "", mid: "", "mid-mid": "", right: "", "right-mid": "", middle: "   " },
    style: { "padding-left": 0, "padding-right": 0 },
  });

  for (const [label, value] of rows) {
    t.push([C.faint(label), C.text(value)]);
  }

  return t.toString();
}

function clearScreen() {
  process.stdout.write("\x1b[2J\x1b[3J\x1b[H");
}

function rule() {
  const width = cols() - PAD.length;
  return C.faint(PAD + "─".repeat(Math.max(width, 10)));
}

// A minimal, terminal-style section header: a path prompt and a rule.
//   ~/projects
//   ──────────
function renderSectionBanner(title) {
  console.log(PAD + C.faint("~/") + C.accent(title.toLowerCase()));
  console.log(rule());
}

// A quiet sub-label within a screen.
function subheading(label) {
  console.log(PAD + C.faint(label));
  console.log();
}

// The home screen: a compact wordmark, tagline, and the profile table.
function renderHome() {
  clearScreen();
  console.log();
  console.log(indent(C.accentDim(fitBanner(PROFILE.name))));
  console.log();
  console.log(PAD + C.dim(PROFILE.tagline));
  console.log(rule());
  console.log();
  console.log(indent(table(PROFILE.about)));
  console.log();
}

// About: the prose, then the stack.
function renderAbout() {
  clearScreen();
  console.log();
  renderSectionBanner("about");
  console.log();

  const width = Math.max(cols() - PAD.length * 2, 30);
  console.log(indent(C.text(wrapText(ABOUT, width))));
  console.log();
  subheading("stack");
  console.log(indent(table(PROFILE.stack)));
}

function renderProject(project, position, total) {
  const width = Math.max(cols() - PAD.length * 2, 30);
  const mark = project.featured ? C.star("★ ") : "";

  console.log();
  console.log(
    PAD + mark + C.title(project.name) + "   " + C.faint(`${position}/${total}`)
  );
  console.log(PAD + C.dim(project.summary));
  if (project.status) console.log(PAD + C.faint(project.status));
  console.log(rule());
  console.log();

  console.log(indent(C.text(wrapText(project.overview, width))));
  console.log();

  console.log(PAD + C.faint("tech") + "   " + C.text(project.tech));
  if (project.link) console.log(PAD + C.faint("link") + "   " + C.accent(project.link));
  console.log();
}

module.exports = {
  C,
  PAD,
  cols,
  wrapText,
  indent,
  rule,
  table,
  subheading,
  renderHome,
  renderAbout,
  renderProject,
  renderSectionBanner,
  clearScreen,
};
