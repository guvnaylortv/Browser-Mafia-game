const fs = require("fs");
const vm = require("vm");

const html = fs.readFileSync("index.html", "utf8");
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);

if (!scriptMatch) {
  throw new Error("No inline game script found.");
}

new vm.Script(scriptMatch[1]);

const requiredIds = [
  "stats",
  "status",
  "locationButtons",
  "locationTitle",
  "locationDescription",
  "actions",
  "characters",
  "log",
  "saveButton",
  "loadButton",
  "newButton",
  "skipDayButton",
  "recruitList",
  "missionMember",
  "missionList",
  "cityPageButton",
  "recruitPageButton",
  "missionsPageButton"
];

for (const id of requiredIds) {
  if (!html.includes(`id="${id}"`)) {
    throw new Error(`Missing required element #${id}.`);
  }
}

if (/<script\s+[^>]*src=/i.test(html)) {
  throw new Error("External scripts are not allowed.");
}

if (/<link\s+[^>]*stylesheet/i.test(html)) {
  throw new Error("External stylesheets are not allowed.");
}

if (/<image\b/i.test(html)) {
  throw new Error("Image elements are not allowed.");
}

console.log("Standalone game validation passed.");
