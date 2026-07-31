import { BrowserPod } from "https://esm.sh/@leaningtech/browserpod@2.17.0";

(async () => {
    // Static site so key is harcoded in. It is domain-locked anyways so nice try
    const pod = await BrowserPod.boot({ apiKey: 'bp1_3e4a215d1e68b6ab246c04cb672d0b0eab42fff3d74a35cef7d6d980512f3a7d'});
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
