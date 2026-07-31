const prompts = require("prompts");
const chalk = require("chalk");
const { PROJECTS } = require("./content");
const {
  renderHome,
  renderDescription,
  renderStack,
  renderProject,
  renderSectionBanner,
  clearScreen,
} = require("./views");
const { runBash } = require("./shell");

const BACK = "__back__";

async function select(message, choices, warn) {
  const { value } = await prompts({
    type: "select",
    name: "value",
    message,
    hint: "↑↓ navigate · ↵ select",
    // Shown in place of the hint while a disabled choice is highlighted.
    warn: warn || "- This option is disabled",
    choices,
    limit: choices.length,
  });

  return value;
}

async function browseProject(startIndex) {
  let index = startIndex;

  while (true) {
    const total = PROJECTS.length;
    clearScreen();
    console.log();
    renderProject(PROJECTS[index], index + 1, total);

    const next = PROJECTS[(index + 1) % total];
    const previous = PROJECTS[(index - 1 + total) % total];

    const value = await select(chalk.white(PROJECTS[index].name), [
      { title: "Next project", value: 1, description: next.name },
      { title: "Previous project", value: -1, description: previous.name },
      { title: "← Back to project list", value: BACK },
    ]);

    if (value === undefined || value === BACK) return;
    index = (index + value + total) % total;
  }
}

// Level 2: the project list.
async function projectsMenu() {
  while (true) {
    clearScreen();
    console.log();
    renderSectionBanner("Projects");
    console.log();

    const choices = PROJECTS.map((project, i) => ({
      title: project.name,
      value: i,
      description: project.summary,
    }));
    choices.push({ title: "← Back to home", value: BACK });

    const value = await select(chalk.white("Pick a project"), choices);
    if (value === undefined || value === BACK) return;

    await browseProject(value);
  }
}

// Level 1: home.
async function homeMenu() {
  renderHome();

  while (true) {
    const value = await select(chalk.white("Where to?"), [
      { title: "About me", value: "about", description: "Who I am" },
      { title: "My Projects", value: "projects", description: "Browse my work" },
      { title: "My Stack", value: "stack", description: "Tools I reach for" },
      { title: chalk.strikethrough("Blog"), value: "blog", disabled: true },
      { title: "Shell", value: "shell", description: "Drop into bash inside the browser" },
    ], chalk.yellow("Coming soon — the blog is not available yet"));

    console.log();

    switch (value) {
      case "about":
        renderDescription();
        break;
      case "stack":
        renderStack();
        break;
      case "shell":
        await runBash();
        break;
      case "projects":
        await projectsMenu();
        renderHome();
        break;
      default:
        return;
    }

    console.log();
  }
}

module.exports = { homeMenu };
