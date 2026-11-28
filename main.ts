// DealHound — Black Friday 2026 entry builder.
// Copies app/ and screenshots/ into the output directory and writes
// dossier.json (schema makefun/dossier/v1) using the kit's buildDossier.
// Output dir comes from MAKEFUN_OUTPUT_DIR (defaults to /output).
// NOTE: the output directory itself is never removed — the grader runs
// this program as unprivileged user 65534 and /output's parent directory
// is not writable by that user, so rmSync on /output itself throws EPERM
// and fails the run. Only the known subpaths inside it are cleaned.
// Copies are made file by file with copyFileSync, and the target
// directories are created fresh by mkdirSync (writable): cpSync would
// also copy the read-only 0555 mode of the grader's /bot directories,
// and a later run's cleanup could not delete anything inside them.

import { copyFileSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Copy a directory tree file by file. Target directories are created
// fresh by mkdirSync, so they stay writable: cpSync would copy the
// read-only 0555 mode of the grader's /bot directories, and a later
// run's cleanup could not delete anything inside them. (The copied
// files themselves keep their read-only mode; nothing writes to them —
// buildDossier only reads, and dossier.json is written as a fresh file.)
function copyDirectory(sourceDir, targetDir) {
  mkdirSync(targetDir, { recursive: true });
  const entries = readdirSync(sourceDir).sort();
  for (const entry of entries) {
    const source = join(sourceDir, entry);
    const target = join(targetDir, entry);
    if (statSync(source).isDirectory()) copyDirectory(source, target);
    else copyFileSync(source, target);
  }
}

// Start from a clean output directory so stale files never ship.
// Only remove the known subpaths inside it: the grader runs as user 65534
// and /output's parent directory is not writable by it, so deleting
// /output itself fails with EPERM.
mkdirSync(out, { recursive: true });
rmSync(join(out, "app"), { recursive: true, force: true });
rmSync(join(out, "screenshots"), { recursive: true, force: true });
rmSync(join(out, "dossier.json"), { force: true });

copyDirectory(join(here, "app"), join(out, "app"));
copyDirectory(join(here, "screenshots"), join(out, "screenshots"));

const dossier = buildDossier(out, { text_max_bytes: 163840 });
writeFileSync(join(out, "dossier.json"), dossier, "utf8");

console.log("Wrote dossier.json (" + dossier.length + " bytes) into " + out);
