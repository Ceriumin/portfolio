const chalk = require("chalk");
require("./src/fonts");
const { homeMenu } = require("./src/menus");

// xterm.js in the browser handles colour fine, but chalk can under-detect it.
if (process.stdout.isTTY && chalk.level < 2) chalk.level = 2;

async function main() {
  await homeMenu();
}

main();
