export type Locale = "es" | "en";

export function localeFrom(request: Request): Locale {
  const requested = new URL(request.url).searchParams.get("lang")?.toLowerCase();
  if (requested === "es" || requested === "en") return requested;

  const accepted = request.headers.get("accept-language")?.toLowerCase() ?? "";
  const ranked = accepted
    .split(",")
    .map((entry, index) => {
      const [tag = "", ...parameters] = entry.trim().split(";");
      const quality = Number(parameters.find((parameter) => parameter.trim().startsWith("q="))?.split("=")[1] ?? "1");
      return { locale: tag.split("-")[0], quality: Number.isFinite(quality) ? quality : 0, index };
    })
    .filter((entry) => entry.locale === "es" || entry.locale === "en")
    .sort((left, right) => right.quality - left.quality || left.index - right.index);
  return ranked[0]?.locale === "en" ? "en" : "es";
}

export function localized(locale: Locale, es: string, en: string): string {
  return locale === "en" ? en : es;
}
