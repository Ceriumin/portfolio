// Parses the editable Markdown from ../content/*.md (inlined at build time into
// contentdata.js) into the structures the views expect. Edit the Markdown
// files, not this one — see content/README.md.

const raw = require("./contentdata");
const { parseFrontmatter, parseSections, parseBlocks } = require("./markdown");

// --- Profile ---------------------------------------------------------------
const profileParsed = parseFrontmatter(raw.profile);
const profileSections = parseSections(profileParsed.body);

const PROFILE = {
  name: profileParsed.data.name,
  tagline: profileParsed.data.tagline,
  about: profileSections.about || [],
  stack: profileSections.stack || [],
};

// --- About -----------------------------------------------------------------
// The views expect one string; a blank line between paragraphs is what the
// wrapper in views.js splits on. The Markdown already uses that convention.
const ABOUT = raw.about.trim();

// --- Projects --------------------------------------------------------------
const PROJECTS = raw.projects.map((md) => {
  const { data, body } = parseFrontmatter(md);
  return {
    name: data.name,
    featured: data.featured === true,
    summary: data.summary,
    status: data.status,
    tech: data.tech,
    link: data.link,
    overview: body,
  };
});

// --- Blog ------------------------------------------------------------------
const POSTS = raw.blog.map((md) => {
  const { data, body } = parseFrontmatter(md);
  return {
    title: data.title,
    date: data.date,
    readingTime: data.readingTime,
    summary: data.summary,
    body: parseBlocks(body),
  };
});

module.exports = { PROFILE, ABOUT, PROJECTS, POSTS };
