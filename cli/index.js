const { spawn } = require("child_process");

const shell = spawn("bash", ["-i"], {
  stdio: "inherit",
  cwd: process.cwd(),
  env: {
    ...process.env,
    TERM: "xterm-256color",
  },
});

shell.on("close", (code) => {
  process.exitCode = code ?? 0;
});
