import { BrowserPod } from "https://esm.sh/@leaningtech/browserpod@2.17.0";

(async () => {
  try {
    const pod = await BrowserPod.boot({ apiKey: 'bp1_7c85b97a8e77737f4aa388775a5b137108df0d9de5a429d55dceb0728428270b'});
    const terminal = await pod.createDefaultTerminal(document.querySelector("#console"));

    await pod.createDirectory("/project");

    const writeFile = async (name, url) => {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`${url} -> HTTP ${response.status}`);

      const contents = await response.text();
      const file = await pod.createFile(`/project/${name}`, "utf-8");
      await file.write(contents);
      await file.close();
    };

    await pod.createDirectory("/project/src", { recursive: true });
    await pod.createDirectory("/project/content", { recursive: true });

    // Keep these lists in sync with ./cli/src and ./cli/content.
    const sources = ["content.js", "views.js", "shell.js", "menus.js"];
    const content = ["profile.json", "about.json", "projects.json"];

    await writeFile("index.js", "./cli/index.js");
    await writeFile("package.json", "./cli/package.json");
    for (const name of sources) {
      await writeFile(`src/${name}`, `./cli/src/${name}`);
    }
    for (const name of content) {
      await writeFile(`content/${name}`, `./cli/content/${name}`);
    }

    await pod.run("npm", ["install"], { echo: false, terminal, cwd: "/project" });
    await pod.run("node", ["index.js"], { echo: false, terminal, cwd: "/project" });
  } catch (err) {
    console.error("BrowserPod failed:", err);
    document.querySelector("#console").textContent = "Error: " + err.message;
  }
})();
