const figlet = require("figlet");
const fontData = require("./fontdata");

// figlet normally lazy-loads .flf files from disk (node_modules/figlet/fonts),
// which don't exist once this is bundled into a single file. build.js embeds
// the handful of fonts fitBanner actually uses into fontdata.js, so we
// register them up front instead.
for (const [name, data] of Object.entries(fontData)) {
  figlet.parseFont(name, data);
}
