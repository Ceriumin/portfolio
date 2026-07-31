const { spawn } = require("child_process");
const chalk = require("chalk");

function runBash() {
  return new Promise((resolve) => {
    console.log(chalk.cyan("   Dropping into bash — type ") + chalk.white("exit") + chalk.cyan(" to come back.\n"));
    console.log(chalk.gray("   You can do anything, including running npm commands."))
    console.log(chalk.gray("   By anything this means also breaking the application."))

    if (process.stdin.isTTY) process.stdin.setRawMode(false);

    process.stdin.pause();

    const child = spawn("bash", ["-i"], { stdio: "inherit" });

    child.on("error", (err) => {
      console.log(chalk.red("   ✖ ") + chalk.gray(`could not start bash: ${err.message}`));
      resolve();
    });

    child.on("close", () => {
      console.log(chalk.cyan("\n   Back to the menu.\n"));
      resolve();
    });
  });
}

module.exports = { runBash };
