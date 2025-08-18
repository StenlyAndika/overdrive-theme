const fs = require("fs");
const path = require("path");
const prettier = require("prettier");
const pkg = require("../package.json");

function readRaw(filePath) {
  return fs.readFileSync(filePath, "utf8").trim();
}

const commentHeader = `// ${pkg.displayName} v${pkg.version} - Auto Generated
// @license ${pkg.license}
// Author: ${pkg.publisher}
// Generated on: ${new Date().toISOString()}
// This file combines base, syntax, and editor UI theme parts

`;

const baseText = readRaw(path.join(__dirname, "../themes/base.json"));
const syntaxText = readRaw(path.join(__dirname, "../themes/syntax.json"));
const uiText = readRaw(path.join(__dirname, "../themes/ui.json"));

const finalText = `{
  ${baseText.slice(1, -1)}, 
  "colors": ${uiText},
  "tokenColors": ${syntaxText}
}`;

(async () => {
  // ✅ Await Prettier
  const prettyText = await prettier.format(commentHeader + finalText, {
    parser: "jsonc",
    tabWidth: 2,
    singleQuote: false,
    trailingComma: "none"
  });

  fs.writeFileSync(
    path.join(__dirname, "../themes/Overdrive-color-theme-1.json"),
    prettyText,
    "utf8"
  );
})();
