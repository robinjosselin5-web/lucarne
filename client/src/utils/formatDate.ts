import type { Lang } from "../routes/paths";

// Les matchs ont lieu en France : on affiche l'heure locale du stade,
// quel que soit le fuseau horaire du visiteur.
const TIME_ZONE = "Europe/Paris";

const locales: Record<Lang, string> = {
  fr: "fr-FR",
  en: "en-GB",
};

export function formatGameDate(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(locales[lang], {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: TIME_ZONE,
  }).format(date);
}

export function formatGameTime(date: Date, lang: Lang): string {
  const parts = new Intl.DateTimeFormat(locales[lang], {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone: TIME_ZONE,
  }).formatToParts(date);

  const hour = parts.find((part) => part.type === "hour")?.value ?? "";
  const minute = parts.find((part) => part.type === "minute")?.value ?? "";

  if (lang === "fr") {
    const h = Number(hour);
    return minute === "00" ? `${h} h` : `${h} h ${minute}`;
  }

  return `${hour}:${minute}`;
}
