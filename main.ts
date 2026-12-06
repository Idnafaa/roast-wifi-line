// One Line, No Mercy: Roast Your Wi-Fi — writes one brutal line to /output/entry.txt.
// Gate: UTF-8 text of 1 to 180 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The burn: five bars of pure confidence, instant failure, and the drop timed
// to the exact second a call starts to matter.
const LINE = "My Wi-Fi has five bars and zero shame: it loads the 'no internet' page instantly, then drops my call the second my boss says my name.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars`);
