# Portfolio terminal

The shell commands and portfolio text live together in the multiline `shellConfig` string in `index.js`.

To edit a section, update the matching Bash function and its here-document: `about()`, `projects()`, `skills()`, or `contact()`.

The `books` and `blog` commands open the same keyboard-driven list-and-detail TUI:

- Book titles, authors, dates, ratings, and reviews are in `books.json`.
- Post titles, dates, and article text are in `blog.json`.
- The shared interface is in `books-tui.js`.

Add a terminal menu by adding a function to `shellConfig` and listing it in `help()`. For another list-and-detail section, add a data file and configure a mode in `books-tui.js`.

Rebuild the app bundle with `npm run build`.
