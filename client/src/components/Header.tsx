import { Menu, X } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { NavLink } from "react-router";
import { type PageKey, pathTo } from "../routes/paths";
import { useLang } from "../routes/useLang";

type Role = "visitor" | "member" | "contributor" | "admin";

// "admin" n'est pas dans la table : l'administration n'a pas de chemin traduit
type NavItem = { page: PageKey | "admin"; labelKey: string };

const links: Record<Role, NavItem[]> = {
  visitor: [
    { page: "games", labelKey: "nav.games" },
    { page: "results", labelKey: "nav.results" },
    { page: "contact", labelKey: "nav.contact" },
    { page: "signIn", labelKey: "nav.signIn" },
    { page: "signUp", labelKey: "nav.signUp" },
  ],
  member: [
    { page: "games", labelKey: "nav.games" },
    { page: "results", labelKey: "nav.results" },
    { page: "contact", labelKey: "nav.contact" },
    { page: "becomeContributor", labelKey: "nav.becomeContributor" },
    { page: "account", labelKey: "nav.account" },
  ],
  contributor: [
    { page: "games", labelKey: "nav.games" },
    { page: "results", labelKey: "nav.results" },
    { page: "contact", labelKey: "nav.contact" },
    { page: "account", labelKey: "nav.account" },
  ],
  admin: [
    { page: "games", labelKey: "nav.games" },
    { page: "results", labelKey: "nav.results" },
    { page: "contact", labelKey: "nav.contact" },
    { page: "account", labelKey: "nav.account" },
    { page: "admin", labelKey: "nav.admin" },
  ],
};

const role: Role = "visitor"; // temporaire, remplacé à l'US connexion

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const lang = useLang();
  const { t } = useTranslation();

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 bg-white p-4">
      <NavLink
        to={pathTo("games", lang)}
        className="font-display text-2xl font-black text-lucarne"
      >
        Lucarne
      </NavLink>
      <button
        type="button"
        className="lg:hidden"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? t("menu.close") : t("menu.open")}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <X aria-hidden="true" className="cursor-pointer" />
        ) : (
          <Menu aria-hidden="true" className="cursor-pointer" />
        )}
      </button>
      <nav
        className={`${isOpen ? "flex" : "hidden"} w-full flex-col gap-2 lg:flex lg:w-auto lg:flex-row lg:gap-4`}
      >
        {links[role].map((link) => (
          <NavLink
            key={link.page}
            to={link.page === "admin" ? "/admin" : pathTo(link.page, lang)}
            className={({ isActive }) =>
              isActive ? "text-lucarne" : "text-ink"
            }
            onClick={() => setIsOpen(false)}
          >
            {t(link.labelKey)}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

export default Header;
