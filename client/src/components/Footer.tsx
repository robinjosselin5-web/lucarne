import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { pathTo } from "../routes/paths";
import { useLang } from "../routes/useLang";
import LanguageSwitcher from "./LanguageSwitcher";

function Footer() {
  const lang = useLang();
  const { t } = useTranslation();

  return (
    <footer className="flex flex-col items-center gap-2 border-t border-gray-200 p-4 text-sm text-gray-600 lg:flex-row lg:justify-between">
      <nav className="flex gap-4">
        <Link to={pathTo("legalNotice", lang)}>{t("footer.legalNotice")}</Link>
        <Link to={pathTo("terms", lang)}>{t("footer.terms")}</Link>
        <Link to={pathTo("contact", lang)}>{t("footer.contact")}</Link>
      </nav>
      <p>© 2026 Lucarne</p>
      <LanguageSwitcher />
    </footer>
  );
}

export default Footer;
