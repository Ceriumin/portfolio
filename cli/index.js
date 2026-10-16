const { spawn } = require("child_process");
const fs = require("fs");
const path = require("path");

const white = "\u001b[37m";
const muted = "\u001b[90m";
const reset = "\u001b[0m";
const cwd = process.cwd();

function printIntro() {
  process.stdout.write(`
   █████████                                    ███                      
  ███░░░░░███                                  ░░░                       
 ███     ░░░  ████████   ██████    ██████      █████  ██████   ████████  
░███         ░░███░░███ ░░░░░███  ███░░███    ░░███  ░░░░░███ ░░███░░███ 
░███    █████ ░███ ░░░   ███████ ░███ ░░░      ░███   ███████  ░███ ░███ 
░░███  ░░███  ░███      ███░░███ ░███  ███     ░███  ███░░███  ░███ ░███ 
 ░░█████████  █████    ░░████████░░██████      ░███ ░░████████ ████ █████
  ░░░░░░░░░  ░░░░░      ░░░░░░░░  ░░░░░░       ░███  ░░░░░░░░ ░░░░ ░░░░░ 
                                           ███ ░███                      
                                          ░░██████                       
                                           ░░░░░░                        
                                                                                             
`);
  process.stdout.write("\n\nType `help` to explore the portfolio. UNIX commands work here too.\n\n");
}

const shellConfig = String.raw`PS1='\w \$ '

help() {
  printf '%s\n' \
    'Portfolio commands:' \
    '  about      Introduction' \
    '  tools      Tools I work with' \
    '  contact    Get in touch' \
    '  books      Books I have read' \
    '  blog       Blog posts' \
    '  help       Show this command guide' \
    '' \
    'Regular UNIX commands work here too.'
}

about() {
  cat <<'ABOUT'

  Software Engineer with a Bachelor's degree in Computer Science. Worked at Leaning Technologies working on the Browserpod.io product ecosystem

  Currently working on Project Treble. Open to work opportunities and collaborations.

ABOUT
}

tools() {
  cat <<'TOOLS'
  
  Tools I work with:

  Frontend · JavaScript · TypeScript · React · Svelte · React Native

  Backend: Node.js · Express · REST APIs

  Databases: MySQL · SQLite

TOOLS
}

contact() {
  cat <<'CONTACT'

  Email: personal@baryla.co.uk
  GitHub: https://github.com/Ceriumin

CONTACT
}

books() {
  node /project/books-tui.js
}

blog() {
  node /project/blog-tui.js
}

`;

function configureShell() {
  fs.writeFileSync(path.join(cwd, ".bashrc"), shellConfig);
}

function startShell() {
  const command = "bash";
  const args = ["--rcfile", path.join(cwd, ".bashrc"), "-i"];
  const shell = spawn(command, args, {
    stdio: "inherit",
    cwd,
    env: { ...process.env, TERM: "xterm-256color" },
  });

  shell.once("error", (error) => {
    process.stderr.write(`${command}: ${error.message}\n`);
    process.exitCode = 1;
  });

  shell.once("close", (code) => {
    process.exitCode = code ?? 0;
  });
}

printIntro();
configureShell();
startShell();
