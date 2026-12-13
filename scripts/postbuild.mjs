// GitHub Pages: disable Jekyll so folders starting with "_" (e.g. _next) are served.
import { writeFileSync, existsSync } from "node:fs";
if (existsSync("out")) writeFileSync("out/.nojekyll", "");
