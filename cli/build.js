// Bundle the minimal CLI so BrowserPod can run it without installing packages
// inside the browser VM.
const path = require("path");
const esbuild = require("esbuild");

esbuild.buildSync({
  entryPoints: [path.join(__dirname, "index.js")],
  bundle: true,
  platform: "node",
  format: "cjs",
  outfile: path.join(__dirname, "dist/bundle.js"),
  minify: true,
});

console.log("Built cli/dist/bundle.js");
