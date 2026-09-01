const chalk = require("chalk");
require("./src/fonts");
const { homeMenu } = require("./src/menus");
const { clearScreen } = require("./src/views");

// xterm.js in the browser handles colour fine, but chalk can under-detect it.
if (process.stdout.isTTY && chalk.level < 2) chalk.level = 2;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// A short, quiet boot sequence. It sets the tone before the menu appears —
// this really is a VM coming up, so the lines aren't entirely fiction.
async function boot() {
  clearScreen();
  console.log();

  const steps = [
    "establishing session",
    "mounting /project",
    "loading modules",
    "warming terminal",
  ];

  for (const step of steps) {
    process.stdout.write(chalk.gray.dim(`   ·  ${step}`));
    await sleep(140);
    process.stdout.write(chalk.cyan.dim("  ok\n"));
    await sleep(60);
  }

  await sleep(160);
}

async function main() {
  await boot();
  await homeMenu();
}

main();
