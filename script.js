import { BrowserPod } from "https://esm.sh/@leaningtech/browserpod@2.17.0";

const consoleElement = document.querySelector("#console");
const statusElement = document.querySelector("#boot-status");
const spinnerElement = document.querySelector("#boot-spinner");
const statusTextElement = statusElement?.querySelector(".sr-only");
const spinnerFrames = ["[-]", "[\\]", "[|]", "[/]"];
let spinnerFrame = 0;
const spinnerInterval = setInterval(() => {
  if (spinnerElement) {
    spinnerElement.textContent = spinnerFrames[spinnerFrame];
    spinnerFrame = (spinnerFrame + 1) % spinnerFrames.length;
  }
}, 120);

function setStatus(message) {
  if (!statusElement) return;
  statusElement.setAttribute("aria-label", message);
  if (statusTextElement) statusTextElement.textContent = message;
  if (!statusElement.isConnected) consoleElement?.parentElement?.appendChild(statusElement);
}

function showStartupError(error) {
  clearInterval(spinnerInterval);
  spinnerElement?.remove();
  if (statusElement) statusElement.textContent = `Error: ${error.message || error}`;
  setStatus(`Could not start the portfolio terminal: ${error.message || error}`);
}

async function startPortfolioTerminal() {
  if (!consoleElement) throw new Error("The #console terminal element is missing.");

  setStatus("Starting BrowserPod…");
  const pod = await BrowserPod.boot({
    apiKey: "bp1_674225b96690f95bdc554b38c01293ef32ca9501321ad97c3fb4f28f0a354db7",
    storageKey: "key",
  });

  const terminal = await pod.createDefaultTerminal(consoleElement, {
    fontFamily: '"Courier New", "Lucida Console", monospace',
    theme: {
      background: "#000",
      foreground: "#fff",
      cursor: "#fff",
      selectionBackground: "#333",
    },
  });

  setStatus("Loading portfolio app into BrowserPod…");
  await pod.createDirectory("/project");

  const appFiles = [
    ["bundle.js", "./cli/dist/bundle.js"],
    ["books-tui.js", "./cli/books-tui.js"],
    ["blog-tui.js", "./cli/blog-tui.js"],
    ["simple-tui.js", "./cli/simple-tui.js"],
    ["books.json", "./cli/books.json"],
    ["blog.json", "./cli/blog.json"],
  ];
  const appContents = await Promise.all(appFiles.map(async ([name, url]) => {
    const response = await fetch(new URL(url, document.baseURI));
    if (!response.ok) {
      throw new Error(`Could not load ${name} (HTTP ${response.status}).`);
    }
    const contents = await response.text();
    if (!contents.trim()) throw new Error(`${name} is empty.`);
    return [name, contents];
  }));

  for (const [name, contents] of appContents) {
    const directories = name.split("/").slice(0, -1);
    let directory = "/project";
    for (const segment of directories) {
      directory += `/${segment}`;
      await pod.createDirectory(directory);
    }
    const file = await pod.createFile(`/project/${name}`, "utf-8");
    await file.write(contents);
    await file.close();
  }

  setStatus("Launching portfolio app…");
  clearInterval(spinnerInterval);
  statusElement?.remove();
  await pod.run("node", ["/project/bundle.js"], {
    echo: false,
    terminal,
    cwd: "/project",
  });
}

startPortfolioTerminal().catch((error) => {
  console.error("Could not start the portfolio terminal:", error);
  showStartupError(error);
});
