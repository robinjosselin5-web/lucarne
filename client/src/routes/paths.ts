export const languages = ["fr", "en"] as const;
export type Lang = (typeof languages)[number];

export const defaultLang: Lang = "fr";

export const paths = {
  games: { fr: "matchs", en: "games" },
  gameDetail: { fr: "matchs/:id", en: "games/:id" },
  results: { fr: "resultats", en: "results" },
  signIn: { fr: "connexion", en: "sign-in" },
  signUp: { fr: "inscription", en: "sign-up" },
  account: { fr: "mon-compte", en: "my-account" },
  becomeContributor: { fr: "devenir-contributeur", en: "become-contributor" },
  contact: { fr: "contact", en: "contact" },
  terms: { fr: "cgu", en: "terms" },
  legalNotice: { fr: "mentions-legales", en: "legal-notice" },
  adminScores: { fr: "admin/scores", en: "admin/scores" },
  adminRequests: { fr: "admin/demandes", en: "admin/requests" },
  adminTeams: { fr: "admin/equipes", en: "admin/teams" },
  adminGames: { fr: "admin/matchs", en: "admin/games" },
  adminMessages: { fr: "admin/messages", en: "admin/messages" },
} as const satisfies Record<string, Record<Lang, string>>;

export type PageKey = keyof typeof paths;

export function pathTo(
  page: PageKey,
  lang: Lang,
  params: Record<string, string | number> = {},
): string {
  const path = paths[page][lang].replace(/:(\w+)/g, (_, name: string) => {
    const value = params[name];
    if (value === undefined) {
      throw new Error(`pathTo("${page}") : paramètre "${name}" manquant`);
    }
    return encodeURIComponent(String(value));
  });

  return `/${lang}/${path}`;
}
