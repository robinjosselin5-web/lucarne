import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Outlet } from "react-router";
import { useLang } from "../routes/useLang";
import Footer from "./Footer";
import Header from "./Header";

function Layout() {
  const lang = useLang();
  const { i18n } = useTranslation();

  useEffect(() => {
    i18n.changeLanguage(lang);
    document.documentElement.lang = lang;
  }, [lang, i18n]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="mx-auto max-w-5xl p-4 flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default Layout;
