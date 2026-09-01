import { BrowserPod } from "https://esm.sh/@leaningtech/browserpod@2.17.0";

(async () => {
  // Static site so key is harcoded in. It is domain-locked anyways so nice try
  const pod = await BrowserPod.boot({ apiKey: 'bp1_674225b96690f95bdc554b38c01293ef32ca9501321ad97c3fb4f28f0a354db7', storageKey: 'key'});
  const terminal = await pod.createDefaultTerminal(document.querySelector("#console"));

  await pod.createDirectory("/project");

  // The CLI is pre-bundled (deps + content baked in, see cli/build.js) so
  // boot only needs to write and run a single file — no npm install.
  const response = await fetch("./cli/dist/bundle.js");
  if (!response.ok) throw new Error(`bundle.js -> HTTP ${response.status}`);
  const contents = await response.text();

  const file = await pod.createFile("/project/bundle.js", "utf-8");
  await file.write(contents);
  await file.close();

  await pod.run("node", ["bundle.js"], { echo: false, terminal, cwd: "/project" });
})();
