import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { text } from "./text.ts";

const out = process.env.OUTPUT_FILE ?? "/output/entry.txt";
await mkdir(dirname(out), { recursive: true });
await writeFile(out, text, "utf8");
