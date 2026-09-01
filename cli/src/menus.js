const prompts = require("prompts");
const { PROJECTS, POSTS } = require("./content");
const {
  C,
  renderHome,
  renderAbout,
  renderProject,
  renderSectionBanner,
  clearScreen,
} = require("./views");
const { renderPost } = require("./blog");
const { runBash } = require("./shell");

const BACK = "__back__";

async function select(message, choices, warn) {
  const { value } = await prompts({
    type: "select",
    name: "value",
    message,
    hint: "↑↓ navigate · ↵ select",
    warn: warn || "- unavailable",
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

    const value = await select(C.dim(PROJECTS[index].name), [
      { title: "Next", value: 1, description: next.name },
      { title: "Previous", value: -1, description: previous.name },
      { title: "← Back to the list", value: BACK },
    ]);

    if (value === undefined || value === BACK) return;
    index = (index + value + total) % total;
  }
}

async function projectsMenu() {
  while (true) {
    clearScreen();
    console.log();
    renderSectionBanner("Projects");
    console.log();

    const choices = PROJECTS.map((project, i) => ({
      title: (project.featured ? "★ " : "  ") + project.name,
      value: i,
      description: project.summary,
    }));
    choices.push({ title: "← Back", value: BACK });

    const value = await select(C.dim("Pick a project"), choices);
    if (value === undefined || value === BACK) return;

    await browseProject(value);
  }
}

async function blogMenu() {
  while (true) {
    clearScreen();
    console.log();
    renderSectionBanner("Blog");
    console.log();

    const choices = POSTS.map((post, i) => ({
      title: post.title,
      value: i,
      description: `${post.date} · ${post.readingTime}`,
    }));
    choices.push({ title: "← Back", value: BACK });

    const value = await select(C.dim("Pick a post"), choices);
    if (value === undefined || value === BACK) return;

    renderPost(POSTS[value]);
    console.log();

    const back = await select(C.dim("End of post"), [
      { title: "← Back to the blog", value: BACK },
    ]);
    if (back === undefined) return;
  }
}

async function homeMenu() {
  renderHome();

  while (true) {
    const value = await select(C.dim("Where to?"), [
      { title: "About", value: "about", description: "Who I am" },
      { title: "Projects", value: "projects", description: "Selected work" },
      { title: "Blog", value: "blog", description: "Writing" },
      { title: "Shell", value: "shell", description: "Drop into bash inside the VM" },
    ]);

    console.log();

    switch (value) {
      case "about":
        renderAbout();
        break;
      case "projects":
        await projectsMenu();
        renderHome();
        break;
      case "blog":
        await blogMenu();
        renderHome();
        break;
      case "shell":
        await runBash();
        break;
      default:
        return;
    }

    console.log();
  }
}

module.exports = { homeMenu };
