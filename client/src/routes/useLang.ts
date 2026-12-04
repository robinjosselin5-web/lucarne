import { useMatches } from "react-router";
import { type Lang, defaultLang, languages } from "./paths";

export function detectBrowserLang(): Lang {
  for (const tag of navigator.languages) {
    const code = tag.slice(0, 2).toLowerCase();
    if ((languages as readonly string[]).includes(code)) {
      return code as Lang;
    }
  }
  return defaultLang;
}

export function useLang(): Lang {
  const matches = useMatches();

  for (let i = matches.length - 1; i >= 0; i--) {
    const handle = matches[i].handle as { lang?: Lang } | undefined;
    if (handle?.lang) {
      return handle.lang;
    }
  }

  return detectBrowserLang();
}
