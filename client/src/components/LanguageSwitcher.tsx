import { useTranslation } from "react-i18next";
import { Link, useMatches } from "react-router";
import { type Lang, type PageKey, languages, pathTo } from "../routes/paths";
import { useLang } from "../routes/useLang";

// Chaque langue s'écrit dans sa propre langue : un anglophone
// perdu sur la version française doit reconnaître « English ».
const languageNames: Record<Lang, string> = {
  fr: "Français",
  en: "English",
};

type RouteHandle = { page?: PageKey; fixedLang?: boolean } | undefined;

function LanguageSwitcher() {
  const lang = useLang();
  const { t } = useTranslation();
  const matches = useMatches();

  if (matches.some((match) => (match.handle as RouteHandle)?.fixedLang)) {
    return null;
  }

  const current = matches[matches.length - 1];
  const page = (current.handle as RouteHandle)?.page ?? "games";
  const params = current.params as Record<string, string>;

  return (
    <nav aria-label={t("language.label")} className="flex gap-2">
      {languages.map((code) => (
        <Link
          key={code}
          to={pathTo(page, code, params)}
          lang={code}
          hrefLang={code}
          aria-label={languageNames[code]}
          aria-current={code === lang ? "true" : undefined}
          className={
            code === lang
              ? "font-semibold text-lucarne-dark"
              : "text-gray-600 underline"
          }
        >
          {code.toUpperCase()}
        </Link>
      ))}
    </nav>
  );
}

export default LanguageSwitcher;
