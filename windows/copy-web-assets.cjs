const fs = require("node:fs");
const path = require("node:path");

const sourceRoot = path.resolve(__dirname, "..");
const webDirectory = path.join(__dirname, "web");

fs.rmSync(webDirectory, { recursive: true, force: true });
fs.mkdirSync(webDirectory, { recursive: true });
fs.copyFileSync(path.join(sourceRoot, "index.html"), path.join(webDirectory, "index.html"));
fs.cpSync(path.join(sourceRoot, "avatars"), path.join(webDirectory, "avatars"), { recursive: true });
