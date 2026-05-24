import { readFileSync } from "node:fs";
import { parse } from "@babel/parser";

let failed = false;

for (const file of process.argv.slice(2)) {
  try {
    const code = readFileSync(file, "utf8");
    parse(code, {
      sourceType: "unambiguous",
      plugins: ["jsx"]
    });
    console.log(`ok ${file}`);
  } catch (error) {
    failed = true;
    console.error(`syntax error in ${file}`);
    console.error(error.message);
  }
}

if (failed) process.exit(1);
