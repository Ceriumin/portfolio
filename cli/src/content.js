// Loads the editable content from ../content/*.json and hands it to the views.
// Edit the JSON files, not this one.

const profile = require("../content/profile.json");
const about = require("../content/about.json");
const projects = require("../content/projects.json");

const PROFILE = profile;

// The views expect one string; a blank line between paragraphs is what the
// wrapper in views.js splits on.
const ABOUT = about.paragraphs.join("\n\n");

const PROJECTS = projects;

module.exports = { PROFILE, ABOUT, PROJECTS };
