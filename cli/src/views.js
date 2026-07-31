const chalk = require("chalk");
const figlet = require("figlet");
const boxen = require("boxen");
const Table = require("cli-table3");
const { PROFILE, ABOUT } = require("./content");

const ACCENT = "cyan";

function fitBanner(name, fonts = ["ANSI Shadow", "Standard", "Small", "Mini"]) {
  const cols = process.stdout.columns || 80;

  for (const font of fonts) {
    const art = figlet.textSync(name, { font });
    const width = Math.max(...art.split("\n").map((line) => line.length));
    if (width <= cols - 2) return art.replace(/\s+$/, "");
  }

  return chalk.bold(name);
}

// Wrap plain text to a width. boxen grows to fit its content instead of
// wrapping it, so long prose has to be broken up before it goes in a box.
function wrapText(body, width) {
  return body
    .split(/\n{2,}/) // blank line = new paragraph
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

const boxStyle = (title) => ({
  title,
  padding: 1,
  margin: { top: 0, bottom: 0, left: 2, right: 0 },
  borderStyle: "round",
  borderColor: "gray",
});

function table(rows) {
  const t = new Table({
    chars: { top: "", "top-mid": "", "top-left": "", "top-right": "", bottom: "", "bottom-mid": "", "bottom-left": "", "bottom-right": "", left: "", "left-mid": "", mid: "", "mid-mid": "", right: "", "right-mid": "", middle: "  " },
    style: { "padding-left": 0, "padding-right": 0 },
  });

  for (const [label, value] of rows) {
    t.push([chalk.gray(label), chalk.white(value)]);
  }

  return t.toString();
}

function clearScreen() {
  process.stdout.write("\x1b[2J\x1b[3J\x1b[H");
}

function rule() {
  const width = Math.min(process.stdout.columns || 80, 92) - 4;
  return chalk.gray("   " + "─".repeat(Math.max(width, 10)));
}

function renderHeader() {
  clearScreen();
  console.log();
  console.log(chalk[ACCENT](fitBanner(PROFILE.name)));
  console.log();
  console.log(chalk.white(`   ${PROFILE.tagline}`));
  console.log(rule());
  console.log();
}

function renderAbout() {
  console.log(boxen(table(PROFILE.about), boxStyle("about")));
}

function renderDescription() {
  // Box chrome eats columns: 2 margin + 2 border + 2 padding, plus slack.
  const width = Math.max((process.stdout.columns || 80) - 12, 30);
  console.log(boxen(chalk.white(wrapText(ABOUT, width)), boxStyle("about me")));
}

// A smaller ASCII banner for section screens, subordinate to the name banner.
function renderSectionBanner(title) {
  console.log(chalk[ACCENT](fitBanner(title, ["Small", "Mini"])));
}

function renderStack() {
  console.log(boxen(table(PROFILE.stack), boxStyle("stack")));
}

// The home screen: banner, tagline, about, and one extra info box.
function renderHome() {
  renderHeader();
  renderAbout();
  console.log();
}

function renderProject(project, position, total) {
  const body = [
    chalk.white(project.summary),
    "",
    table([
      ["Tech", project.tech],
    ]),
    "",
    chalk.gray(project.details),
  ].join("\n");

  console.log(boxen(body, boxStyle(`${project.name}  (${position}/${total})`)));
}

module.exports = {
  renderHome,
  renderHeader,
  renderAbout,
  renderStack,
  renderProject,
  renderDescription,
  renderSectionBanner,
  clearScreen,
  ACCENT,
};
