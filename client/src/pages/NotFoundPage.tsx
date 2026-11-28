import { Link } from "react-router";

function NotFoundPage() {
  return (
    <>
      <h1 className="font-display font-extrabold text-3xl">Page introuvable</h1>
      <Link to="/games">Retour aux matchs</Link>
    </>
  );
}

export default NotFoundPage;
