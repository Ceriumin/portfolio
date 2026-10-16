const { runTui } = require("./simple-tui");

runTui({
  source: "blog.json",
  label: "posts",
  title: "BLOG",
  metadata: (post) => post.date || "Date not published",
  bodyLabel: "body",
});
