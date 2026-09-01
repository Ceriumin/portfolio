// Tiny, dependency-free syntax highlighter for the blog's code blocks.
// Each source line is highlighted independently (no multi-line state), which is
// all the code-snippet renderer needs. Tokenising character-by-character means
// we never re-scan our own ANSI escape codes, so colours can't nest or corrupt.
const chalk = require("chalk");

const JS_KEYWORDS = new Set(
  "const let var function return if else for while do switch case break continue import from export default new class extends super async await try catch finally throw typeof instanceof of in yield void delete this".split(" ")
);
const JS_LITERALS = new Set("true false null undefined NaN Infinity".split(" "));

const isIdStart = (c) => /[A-Za-z_$]/.test(c);
const isId = (c) => /[A-Za-z0-9_$]/.test(c);

function highlightJs(src) {
  let out = "";
  let i = 0;
  const n = src.length;

  while (i < n) {
    const c = src[i];

    // Line comment — everything from here on is a comment.
    if (c === "/" && src[i + 1] === "/") {
      out += chalk.gray(src.slice(i));
      break;
    }

    // String / template literal (single line).
    if (c === '"' || c === "'" || c === "`") {
      let j = i + 1;
      while (j < n && src[j] !== c) {
        if (src[j] === "\\") j++;
        j++;
      }
      j = Math.min(j + 1, n);
      out += chalk.green(src.slice(i, j));
      i = j;
      continue;
    }

    // Number.
    if (/[0-9]/.test(c)) {
      let j = i + 1;
      while (j < n && /[0-9._xXa-fA-F]/.test(src[j])) j++;
      out += chalk.yellow(src.slice(i, j));
      i = j;
      continue;
    }

    // Identifier, keyword, literal or function name.
    if (isIdStart(c)) {
      let j = i + 1;
      while (j < n && isId(src[j])) j++;
      const word = src.slice(i, j);
      let k = j;
      while (k < n && src[k] === " ") k++;

      if (JS_KEYWORDS.has(word)) out += chalk.magenta(word);
      else if (JS_LITERALS.has(word)) out += chalk.yellow(word);
      else if (src[k] === "(") out += chalk.blue(word);
      else out += word;
      i = j;
      continue;
    }

    out += c;
    i++;
  }

  return out;
}

function highlightBash(src) {
  const trimmed = src.trimStart();
  if (trimmed.startsWith("#")) return chalk.gray(src);

  let out = "";
  let i = 0;
  const n = src.length;
  let firstWord = true;

  while (i < n) {
    const c = src[i];

    if (c === "#") {
      out += chalk.gray(src.slice(i));
      break;
    }

    if (c === '"' || c === "'") {
      let j = i + 1;
      while (j < n && src[j] !== c) {
        if (src[j] === "\\") j++;
        j++;
      }
      j = Math.min(j + 1, n);
      out += chalk.green(src.slice(i, j));
      i = j;
      continue;
    }

    // A flag like -v or --echo.
    if (c === "-" && (i === 0 || src[i - 1] === " ")) {
      let j = i;
      while (j < n && src[j] !== " ") j++;
      out += chalk.yellow(src.slice(i, j));
      i = j;
      continue;
    }

    if (isIdStart(c)) {
      let j = i + 1;
      while (j < n && isId(src[j])) j++;
      const word = src.slice(i, j);
      out += firstWord ? chalk.cyan(word) : word;
      firstWord = false;
      i = j;
      continue;
    }

    if (c !== " ") firstWord = false;
    out += c;
    i++;
  }

  return out;
}

function highlight(line, lang) {
  switch ((lang || "").toLowerCase()) {
    case "js":
    case "ts":
    case "javascript":
    case "typescript":
      return highlightJs(line);
    case "bash":
    case "sh":
    case "shell":
      return highlightBash(line);
    default:
      return chalk.white(line);
  }
}

module.exports = { highlight };
