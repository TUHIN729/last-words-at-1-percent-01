import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Last words of a phone at 1% battery: the screen dims, the apps close,
// and for once the phone gets to do the ghosting.
const LINE =
  "At 1% my screen dims, my apps close \u2014 and for the first time ever, I'm the one leaving you on read.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
