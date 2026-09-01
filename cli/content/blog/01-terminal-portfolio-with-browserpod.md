---
title: Building a Terminal Portfolio with BrowserPod
date: 2026-09-01
readingTime: 6 min read
summary: How this site runs a real Linux VM in your browser and renders a CLI portfolio inside.
---

A lot of the portfolios nowadays, I can't lie are weak nowadays, certainly with the introduction of LLMs as it is easy to bang out a website in a few minutes describing your projects and whatnot.
It isn't as interesting or cool like it used to be to have your own website/portfolio. If you really want to do it, you probably would want to stand out from the pack. At least thats what I thought
as well. I decided to make something more interesting. Terminals are awesome, many developers probably find them like their second home, and a TUI portfolio would be neat, but I didn't want to make
people clone some project and add it to their global dependencies just to view some of my lame boring posts. I am not that interesting.

Everything you are reading here however, is a small NodeJS program running inside of an actual Linux VM, with the VM running inside of the Browser, compiled to WebAssembly. No server renders this
and there is no backend. It quite literally boots an operating system and hands you the shell, in the browser. Now that is cool.

If you would like to know how to do the same, well you're in the right place. I'm not going to go over how the TUI app is made, it isn't rocket science.

### How does this work?

The short version: there is no clever trick and no smoke. A real Linux machine boots in a
browser tab, Node starts inside it, and a small CLI draws everything you see.

## BrowserPod, and CheerpX underneath it

[BrowserPod](https://browserpod.io) is the thing I call `boot()` on, but the engine doing the
heavy lifting under it is **CheerpX** which is an x86 virtualization layer that runs entirely in the
browser. It is worth pulling apart what "runs a Linux VM in WebAssembly" actually means, because
it is doing more than the phrase lets on.

CheerpX is not an emulator that interprets one instruction at a time as that would be painfully
slow. It is a **binary translator**: it takes the actual x86 machine code of unmodified Linux
executables and translates it, in tiers, into WebAssembly that the browser's own JIT then
compiles down to native code. Hot paths get translated ahead of time and cached; cold code falls
back to a slower interpreter. So `node` running inside the tab is the real, stock `node` binary.

Around that sit the parts that make it a *system* rather than a CPU:

- A **Linux syscall layer** that services everything the guest asks for being `open`, `read`,
  `mmap`, `clone`, mapping it onto browser primitives.
- A **filesystem** backed by a read-only disk image streamed over HTTP in chunks (you only pay
  for the blocks you touch), with a **copy-on-write overlay** on top. Writes land in that overlay,
  not the image.
- A **virtual network stack**, which is unused here.

Two consequences fall out of that design and both show up in this repo:

> The VM's memory is a `SharedArrayBuffer`, and CheerpX runs the guest on a Web Worker off the
> main thread. Browsers only hand you a `SharedArrayBuffer` when the page is **cross-origin
> isolated** (the COOP and COEP headers). GitHub Pages can't set custom headers, which is
> why there's a `coi-serviceworker.js` in the page that installs those headers itself
> and reloads once on the first visit. This may be implemented differently depending on the
> hosting provider.

The second consequence is persistence. That copy-on-write overlay can be pinned to browser
storage (IndexedDB) with a key, the `storageKey: 'key'` I pass to `boot()`. Reload the tab and
the writable layer is still there, so the machine has a memory between visits instead of booting
fresh every time.

## The boot sequence

Here is the whole path, from a static tab to a shell drawing a portfolio:

```diagram
   your browser tab  —  no server, no backend once the assets load
   ───────────────────────────────────────────────────────────────

   coi-serviceworker.js
        └─▶ installs COOP / COEP  →  cross-origin isolation
                                     (unlocks SharedArrayBuffer)
                                            │ required by
                                            ▼
   script.js  ──▶  BrowserPod.boot({ apiKey, storageKey })
        │
        ▼
   ┌─ BrowserPod / CheerpX ───────────────────────────────────────────┐
   │  a full x86 Linux VM, x86 machine code translated to WebAssembly │
   │                                                                  │
   │  Linux kernel + userspace   ·   COW filesystem  ⇄  IndexedDB     │
   │        │  runs                                                   │
   │        ▼                                                         │
   │  node  bundle.js      ← the entire CLI: deps + content baked in  │
   └──────────────────────────────────────────────────────────────────┘
        │  stdout / stdin
        ▼
   xterm.js terminal  ──▶  #console        
```

Walking the wiring in [`script.js`](https://github.com/), it is only a handful of steps:

```js title=script.js
const pod = await BrowserPod.boot({ apiKey, storageKey: 'key' });
const terminal = await pod.createDefaultTerminal(document.querySelector("#console"));

await pod.createDirectory("/project");

// The CLI is pre-bundled (deps + content baked in, see cli/build.js) so
// boot only has to write and run one file. No npm install inside the VM.
const contents = await (await fetch("./cli/dist/bundle.js")).text();
const file = await pod.createFile("/project/bundle.js", "utf-8");
await file.write(contents);
await file.close();

// Run the CLI inside the VM. You could theoretically run any Node program, and
// install it with `npm install` inside the VM. if you so wish. Check the last
// statement in this blog post.
await pod.run("node", ["bundle.js"], { echo: false, terminal, cwd: "/project" });
```

The one detail that makes this snappy is that **the CLI is a single bundled file**. An
`esbuild` step (`cli/build.js`) inlines every dependency, `chalk`, `figlet`, the lot *and*
the Markdown content into one `bundle.js`. So booting the app never runs `npm install` inside
the VM; it writes exactly one file and runs `node bundle.js`. The VM boot dominates the wait and
the app itself starts the instant Node is up. Although if you so wish you can run `npm install`
and `npm run build` in the VM.

Building onto this, in one of my projects I mention BrowserCode. I helped build the foundations of it, and it has slightly become vibe-coded slop after I stopped working on it but
it is still awesome nevertheless. It pushes the limits of what you can do with BrowserPod, all in one big web application. This includes:

- Spinning up agent CLIs such as Codex and Claude Code, all which can interact with the filesystem. 
- Launchng node based frameworks, such as React, Svelte etc
- Launching a preview as a portal which can be shared with others with Hot Module Reloading.
- Git integration, including git cloning etc.

There are also plans for more runtimes I think including python and rust but to be fair I am not really updated on what is being added :P



