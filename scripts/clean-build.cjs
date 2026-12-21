const fs = require("node:fs");
const path = require("node:path");

for (const directory of ["dist", "dist-cjs"])
  fs.rmSync(path.join(__dirname, "..", directory), {
    recursive: true,
    force: true,
  });
