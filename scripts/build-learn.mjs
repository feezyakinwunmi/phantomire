/**
 * BUILD PHANTOMIRE LEARN
 * ---------------------------------------------------------------
 * The learning site is its own small Astro project in /learn.
 * This builds it, then copies the finished pages into public/learn,
 * so they open at www.phantomiretechnologies.com/learn.
 *
 * `npm run build` runs this before the main site.
 */
import { execSync } from "node:child_process";
import { cpSync, rmSync } from "node:fs";

const run = (command) => execSync(command, { cwd: "learn", stdio: "inherit" });

run("npm ci --no-audit --no-fund");
run("npm run build");

rmSync("public/learn", { recursive: true, force: true });
cpSync("learn/dist", "public/learn", { recursive: true });
