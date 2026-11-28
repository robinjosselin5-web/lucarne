import { Menu, X } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router";
import { type Lang, type PageKey, pathTo } from "../routes/paths";

type Role = "visitor" | "member" | "contributor" | "admin";

// "admin" n'est pas dans la table : l'administration n'a pas de chemin traduit
type NavItem = { page: PageKey | "admin"; label: string };

const links: Record<Role, NavItem[]> = {
  visitor: [
    { page: "games", label: "Matchs" },
    { page: "results", label: "Résultats" },
    { page: "contact", label: "Contact" },
    { page: "signIn", label: "Connexion" },
    { page: "signUp", label: "Inscription" },
  ],
  member: [
    { page: "games", label: "Matchs" },
    { page: "results", label: "Résultats" },
    { page: "contact", label: "Contact" },
    { page: "becomeContributor", label: "Devenir contributeur" },
    { page: "account", label: "Mon compte" },
  ],
  contributor: [
    { page: "games", label: "Matchs" },
    { page: "results", label: "Résultats" },
    { page: "contact", label: "Contact" },
    { page: "account", label: "Mon compte" },
  ],
  admin: [
    { page: "games", label: "Matchs" },
    { page: "results", label: "Résultats" },
    { page: "contact", label: "Contact" },
    { page: "account", label: "Mon compte" },
    { page: "admin", label: "Administration" },
  ],
};

const role: Role = "visitor"; // temporaire, remplacé à l'US connexion
const lang: Lang = "fr"; // temporaire, remplacé par la langue courante à la 3.8.3

function Header() {
  const [isOpen, setIsOpen] = useState(false);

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
        aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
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
            {link.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

export default Header;
