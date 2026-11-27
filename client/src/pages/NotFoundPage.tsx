import { Link } from "react-router";

function NotFoundPage() {
  return (
    <>
      <h1>Page 404</h1>
      <Link to="/matchs">Retour aux matchs</Link>
    </>
  );
}

export default NotFoundPage;
