import { useTranslation } from "react-i18next";

function UpcomingGamesPage() {
  const { t } = useTranslation("games");

  return (
    <h1 className="font-display font-extrabold text-3xl">
      {t("upcoming.title")}
    </h1>
  );
}

export default UpcomingGamesPage;
