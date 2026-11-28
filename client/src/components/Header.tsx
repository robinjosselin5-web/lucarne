import { Menu, X } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router";
type Role = "visitor" | "member" | "contributor" | "admin";

const links: Record<Role, { to: string; label: string }[]> = {
  visitor: [
    { to: "/games", label: "Matchs" },
    { to: "/results", label: "Résultats" },
    { to: "/contact", label: "Contact" },
    { to: "/sign-in", label: "Connexion" },
    { to: "/sign-up", label: "Inscription" },
  ],
  member: [
    { to: "/games", label: "Matchs" },
    { to: "/results", label: "Résultats" },
    { to: "/contact", label: "Contact" },
    { to: "/become-contributor", label: "Devenir contributeur" },
    { to: "/my-account", label: "Mon compte" },
  ],
  contributor: [
    { to: "/games", label: "Matchs" },
    { to: "/results", label: "Résultats" },
    { to: "/contact", label: "Contact" },
    { to: "/my-account", label: "Mon compte" },
  ],
  admin: [
    { to: "/games", label: "Matchs" },
    { to: "/results", label: "Résultats" },
    { to: "/contact", label: "Contact" },
    { to: "/my-account", label: "Mon compte" },
    { to: "/admin", label: "Administration" },
  ],
};

const role: Role = "visitor"; // temporaire, remplacé à l'US connexion

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 bg-white p-4">
      <NavLink
        to="/games"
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
            key={link.to}
            to={link.to}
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
