import { Link } from "react-router";
import { type Lang, pathTo } from "../routes/paths";

const lang: Lang = "fr"; // temporaire, remplacé par la langue courante à la 3.8.3

function Footer() {
  return (
    <footer className="flex flex-col items-center gap-2 border-t border-gray-200 p-4 text-sm text-gray-600 lg:flex-row lg:justify-between">
      <nav className="flex gap-4">
        <Link to={pathTo("legalNotice", lang)}>Mentions légales</Link>
        <Link to={pathTo("terms", lang)}>CGU</Link>
        <Link to={pathTo("contact", lang)}>Contact</Link>
      </nav>
      <p>© 2026 Lucarne</p>
    </footer>
  );
}

export default Footer;
