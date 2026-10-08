var{spawn:s}=require("child_process"),o=s("bash",["-i"],{stdio:"inherit",cwd:process.cwd(),env:{...process.env,TERM:"xterm-256color"}});o.on("close",e=>{process.exitCode=e??0});
