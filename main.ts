// News-image entry: the program copies the front-page image beside it to /output/entry.png.
// The file is a JPEG in a .png name; the gate tells PNG from JPEG by its first bytes.
import {readFileSync, writeFileSync, mkdirSync} from "node:fs";
import {join, dirname} from "node:path";
import {fileURLToPath} from "node:url";
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, {recursive: true});
writeFileSync(join(out, "entry.png"), readFileSync(join(dirname(fileURLToPath(import.meta.url)), "entry.png")));
