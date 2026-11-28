import { Link } from "react-router";

function Footer() {
  return (
    <header>
      <nav className="flex w-full gap-1 px-2 py-2">
        <Link to="/legal-notice">Mentions légales</Link>
        <Link to="/terms">C.G.U</Link>
        <Link to="/contact">Contact</Link>
        <p>© 2026 Lucarne</p>
      </nav>
    </header>
  );
}

export default Footer;
