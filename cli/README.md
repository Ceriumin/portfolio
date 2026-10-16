# Portfolio terminal

The shell commands and portfolio text live together in the multiline `shellConfig` string in `index.js`.

To edit a section, update the matching Bash function and its here-document: `about()`, `projects()`, `skills()`, or `contact()`.

The `books` and `blog` commands have separate entry points for the simple keyboard-driven list-and-detail TUI. Both use the shared navigation code in `simple-tui.js`.

- Book titles, authors, dates, ratings, and reviews are in `books.json`.
- Post titles, dates, and article text are in `blog.json`.
- The books interface is in `books-tui.js`.
- The blog entry point is in `blog-tui.js` and opens the blog view.
- Use the up/down arrow keys or `j`/`k` to move, and `q` or `Esc` to exit.

Add a terminal menu by adding a function to `shellConfig` and listing it in `help()`. For another list-and-detail section, add a data file and call `runTui` from its own entry point.

Rebuild the app bundle from this directory with `npm run build`.
