const { spawn } = require("child_process");
const chalk = require("chalk");

// Hand the terminal over to a real interactive bash and wait for it to quit.
function runBash() {
  return new Promise((resolve) => {
    console.log(chalk.cyan("   Dropping into bash — type ") + chalk.white("exit") + chalk.cyan(" to come back.\n"));

    // prompts leaves stdin in raw mode; bash needs it back in line mode to
    // handle its own line editing and Ctrl+C.
    if (process.stdin.isTTY) process.stdin.setRawMode(false);

    // Pause, don't resume: while node is reading fd 0 it steals the keystrokes
    // that bash is waiting for, since stdio:"inherit" shares the same fd.
    process.stdin.pause();

    // -i forces interactive mode even if bash's isatty check comes back false,
    // which otherwise makes it read to EOF and exit immediately.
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
