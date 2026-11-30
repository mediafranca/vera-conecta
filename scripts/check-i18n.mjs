import { existsSync, readFileSync } from "node:fs";
import { dirname, relative, sep } from "node:path";

const manifest = JSON.parse(readFileSync("docs/i18n-manifest.json", "utf8"));
const posix = (path) => path.split(sep).join("/");
const failures = [];

for (const [spanish, english] of manifest.pairs) {
  if (!existsSync(spanish)) failures.push(`falta fuente española: ${spanish}`);
  if (!existsSync(english)) failures.push(`falta traducción inglesa: ${english}`);
  if (!existsSync(spanish) || !existsSync(english)) continue;
  const spanishText = readFileSync(spanish, "utf8");
  const englishText = readFileSync(english, "utf8");
  const toEnglish = posix(relative(dirname(spanish), english));
  const toSpanish = posix(relative(dirname(english), spanish));
  if (!spanishText.includes(toEnglish)) failures.push(`${spanish} no enlaza ${toEnglish}`);
  if (!englishText.includes(toSpanish)) failures.push(`${english} no enlaza ${toSpanish}`);
}

if (failures.length > 0) throw new Error(`paridad i18n incompleta:\n- ${failures.join("\n- ")}`);
console.log(`paridad i18n: ${manifest.pairs.length} pares ES/EN`);
