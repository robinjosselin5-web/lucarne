import { Link } from "react-router";
import { type Lang, pathTo } from "../routes/paths";

const lang: Lang = "fr"; // temporaire, remplacé par la langue courante à la 3.8.3

function NotFoundPage() {
  return (
    <section className="flex flex-col gap-4">
      <h1 className="font-display font-extrabold text-3xl">Page introuvable</h1>
      <p>Cette page n'existe pas ou a été déplacée.</p>
      <Link to={pathTo("games", lang)} className="text-lucarne-dark underline">
        Retour aux matchs
      </Link>
    </section>
  );
}

export default NotFoundPage;
