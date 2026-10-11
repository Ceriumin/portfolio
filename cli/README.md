# Portfolio terminal

The shell commands and portfolio text live together in the multiline `shellConfig` string in `index.js`.

To edit a section, update the matching Bash function and its here-document: `about()`, `projects()`, `skills()`, or `contact()`.

The `books` and `blog` commands have separate entry points for the keyboard-driven list-and-detail TUI:

- Book titles, authors, dates, ratings, and reviews are in `books.json`.
- Post titles, dates, and article text are in `blog.json`.
- The books interface is in `books-tui.js`; its title notes that the reading count starts in 2026.
- The blog entry point is in `blog-tui.js` and opens the blog view.

Add a terminal menu by adding a function to `shellConfig` and listing it in `help()`. For another list-and-detail section, add a data file and copy the standalone TUI logic into its own entry point.

Rebuild the app bundle with `npm run build`.
