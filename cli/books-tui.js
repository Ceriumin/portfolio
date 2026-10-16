const { runTui } = require("./simple-tui");

runTui({
  source: "books.json",
  label: "books",
  title: "BOOKS",
  metadata: (book) => [
    book.author,
    book.dateRead || "Date not recorded",
    book.rating ? `Rating: ${book.rating}` : "",
  ].filter(Boolean).join(" · "),
  bodyLabel: "review",
});
