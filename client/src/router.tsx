import type { ReactElement } from "react";
import { Navigate, type RouteObject, createBrowserRouter } from "react-router";
import Layout from "./components/Layout";
import AccountPage from "./pages/AccountPage";
import AdminGamesPage from "./pages/AdminGamesPage";
import AdminMessagesPage from "./pages/AdminMessagesPage";
import AdminRequestsPage from "./pages/AdminRequestsPage";
import AdminScoresPage from "./pages/AdminScoresPage";
import AdminTeamsPage from "./pages/AdminTeamsPage";
import ContactPage from "./pages/ContactPage";
import ContributorRequestPage from "./pages/ContributorRequestPage";
import GameDetailPage from "./pages/GameDetailPage";
import LegalNoticePage from "./pages/LegalNoticePage";
import LoginPage from "./pages/LoginPage";
import NotFoundPage from "./pages/NotFoundPage";
import RegisterPage from "./pages/RegisterPage";
import ResultsPage from "./pages/ResultsPage";
import TermsPage from "./pages/TermsPage";
import UpcomingGamesPage from "./pages/UpcomingGamesPage";
import { type PageKey, languages, pathTo, paths } from "./routes/paths";
import { detectBrowserLang } from "./routes/useLang";

// Une page (clé de la table) = un composant
const pages: Record<PageKey, ReactElement> = {
  games: <UpcomingGamesPage />,
  gameDetail: <GameDetailPage />,
  results: <ResultsPage />,
  signIn: <LoginPage />,
  signUp: <RegisterPage />,
  account: <AccountPage />,
  becomeContributor: <ContributorRequestPage />,
  contact: <ContactPage />,
  terms: <TermsPage />,
  legalNotice: <LegalNoticePage />,
  adminScores: <AdminScoresPage />,
  adminGames: <AdminGamesPage />,
  adminTeams: <AdminTeamsPage />,
  adminMessages: <AdminMessagesPage />,
  adminRequests: <AdminRequestsPage />,
};

// Pour chaque langue : /fr/... et /en/...
const localizedRoutes: RouteObject[] = languages.map((lang) => ({
  path: lang,
  handle: { lang },
  children: [
    { index: true, element: <Navigate to={pathTo("games", lang)} replace /> },
    ...(Object.keys(paths) as PageKey[]).map((page) => ({
      path: paths[page][lang],
      element: pages[page],
      handle: { lang, page },
    })),
    { path: "*", element: <NotFoundPage /> },
  ],
}));

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Navigate to={pathTo("games", detectBrowserLang())} replace />,
      },
      ...localizedRoutes,
      {
        path: "admin",
        handle: { lang: "fr", fixedLang: true },
        children: [
          { index: true, element: <Navigate to="/admin/scores" replace /> },
          { path: "scores", element: <AdminScoresPage /> },
          { path: "games", element: <AdminGamesPage /> },
          { path: "messages", element: <AdminMessagesPage /> },
          { path: "requests", element: <AdminRequestsPage /> },
          { path: "teams", element: <AdminTeamsPage /> },
        ],
      },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);

export default router;
