// DealHound — Black Friday 2026 entry builder.
// Copies app/ and screenshots/ into the output directory and writes
// dossier.json (schema makefun/dossier/v1) using the kit's buildDossier.
// Output dir comes from MAKEFUN_OUTPUT_DIR (defaults to /output).

import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Start from a clean output directory so stale files never ship.
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

cpSync(join(here, "app"), join(out, "app"), { recursive: true });
cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });

const dossier = buildDossier(out, { text_max_bytes: 163840 });
writeFileSync(join(out, "dossier.json"), dossier, "utf8");

console.log("Wrote dossier.json (" + dossier.length + " bytes) into " + out);
