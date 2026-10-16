var{spawn:c}=require("child_process"),i=require("fs"),s=require("path");var e=process.cwd();function a(){process.stdout.write(`
   \u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588                                    \u2588\u2588\u2588                      
  \u2588\u2588\u2588\u2591\u2591\u2591\u2591\u2591\u2588\u2588\u2588                                  \u2591\u2591\u2591                       
 \u2588\u2588\u2588     \u2591\u2591\u2591  \u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588   \u2588\u2588\u2588\u2588\u2588\u2588    \u2588\u2588\u2588\u2588\u2588\u2588      \u2588\u2588\u2588\u2588\u2588  \u2588\u2588\u2588\u2588\u2588\u2588   \u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588  
\u2591\u2588\u2588\u2588         \u2591\u2591\u2588\u2588\u2588\u2591\u2591\u2588\u2588\u2588 \u2591\u2591\u2591\u2591\u2591\u2588\u2588\u2588  \u2588\u2588\u2588\u2591\u2591\u2588\u2588\u2588    \u2591\u2591\u2588\u2588\u2588  \u2591\u2591\u2591\u2591\u2591\u2588\u2588\u2588 \u2591\u2591\u2588\u2588\u2588\u2591\u2591\u2588\u2588\u2588 
\u2591\u2588\u2588\u2588    \u2588\u2588\u2588\u2588\u2588 \u2591\u2588\u2588\u2588 \u2591\u2591\u2591   \u2588\u2588\u2588\u2588\u2588\u2588\u2588 \u2591\u2588\u2588\u2588 \u2591\u2591\u2591      \u2591\u2588\u2588\u2588   \u2588\u2588\u2588\u2588\u2588\u2588\u2588  \u2591\u2588\u2588\u2588 \u2591\u2588\u2588\u2588 
\u2591\u2591\u2588\u2588\u2588  \u2591\u2591\u2588\u2588\u2588  \u2591\u2588\u2588\u2588      \u2588\u2588\u2588\u2591\u2591\u2588\u2588\u2588 \u2591\u2588\u2588\u2588  \u2588\u2588\u2588     \u2591\u2588\u2588\u2588  \u2588\u2588\u2588\u2591\u2591\u2588\u2588\u2588  \u2591\u2588\u2588\u2588 \u2591\u2588\u2588\u2588 
 \u2591\u2591\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588  \u2588\u2588\u2588\u2588\u2588    \u2591\u2591\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2591\u2591\u2588\u2588\u2588\u2588\u2588\u2588      \u2591\u2588\u2588\u2588 \u2591\u2591\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588 \u2588\u2588\u2588\u2588 \u2588\u2588\u2588\u2588\u2588
  \u2591\u2591\u2591\u2591\u2591\u2591\u2591\u2591\u2591  \u2591\u2591\u2591\u2591\u2591      \u2591\u2591\u2591\u2591\u2591\u2591\u2591\u2591  \u2591\u2591\u2591\u2591\u2591\u2591       \u2591\u2588\u2588\u2588  \u2591\u2591\u2591\u2591\u2591\u2591\u2591\u2591 \u2591\u2591\u2591\u2591 \u2591\u2591\u2591\u2591\u2591 
                                           \u2588\u2588\u2588 \u2591\u2588\u2588\u2588                      
                                          \u2591\u2591\u2588\u2588\u2588\u2588\u2588\u2588                       
                                           \u2591\u2591\u2591\u2591\u2591\u2591                        
                                                                                             
`),process.stdout.write(`

Type \`help\` to explore the portfolio. UNIX commands work here too.

`)}var l=String.raw`PS1='\w \$ '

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

`;function p(){i.writeFileSync(s.join(e,".bashrc"),l)}function u(){let t="bash",n=["--rcfile",s.join(e,".bashrc"),"-i"],r=c(t,n,{stdio:"inherit",cwd:e,env:{...process.env,TERM:"xterm-256color"}});r.once("error",o=>{process.stderr.write(`${t}: ${o.message}
`),process.exitCode=1}),r.once("close",o=>{process.exitCode=o??0})}a();p();u();
