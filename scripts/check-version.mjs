import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const versionPattern = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/;
const current = JSON.parse(readFileSync("package.json", "utf8")).version;
const source = readFileSync("src/version.ts", "utf8").match(/VERSION\s*=\s*"([^"]+)"/)?.[1];
const changelog = readFileSync("CHANGELOG.md", "utf8");

if (!versionPattern.test(current)) throw new Error(`package.json contiene una versión SemVer inválida: ${current}`);
if (source !== current) throw new Error(`src/version.ts (${source ?? "ausente"}) no coincide con package.json (${current})`);
if (!changelog.includes(`## [${current}]`)) throw new Error(`CHANGELOG.md no contiene la versión ${current}`);

const baseFlag = process.argv.indexOf("--base");
if (baseFlag !== -1) {
  const base = process.argv[baseFlag + 1];
  if (base === undefined) throw new Error("--base necesita una referencia Git");
  const prior = JSON.parse(execFileSync("git", ["show", `${base}:package.json`], { encoding: "utf8" })).version;
  const parts = (version) => version.split("-")[0].split(".").map(Number);
  const [aMajor, aMinor, aPatch] = parts(current);
  const [bMajor, bMinor, bPatch] = parts(prior);
  const advanced = aMajor > bMajor || aMajor === bMajor && (aMinor > bMinor || aMinor === bMinor && aPatch > bPatch);
  if (!advanced) throw new Error(`cada avance debe incrementar SemVer: ${prior} → ${current}`);
}

console.log(`versión coherente: ${current}`);
