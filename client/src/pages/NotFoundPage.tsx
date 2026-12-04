import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { pathTo } from "../routes/paths";
import { useLang } from "../routes/useLang";

function NotFoundPage() {
  const lang = useLang();
  const { t } = useTranslation();

  return (
    <section className="flex flex-col gap-4">
      <h1 className="font-display font-extrabold text-3xl">
        {t("notFound.title")}
      </h1>
      <p>{t("notFound.text")}</p>
      <Link to={pathTo("games", lang)} className="text-lucarne-dark underline">
        {t("notFound.back")}
      </Link>
    </section>
  );
}

export default NotFoundPage;
