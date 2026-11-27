import { createBrowserRouter, Navigate } from "react-router";
import Layout from "./components/Layout";
import UpcomingGamesPage from "./pages/UpcomingGamesPage";
import AdminScoresPage from "./pages/AdminScoresPage";
import NotFoundPage from "./pages/NotFoundPage";
import AccountPage from "./pages/AccountPage";
import ContactPage from "./pages/ContactPage";
import GameDetailPage from "./pages/GameDetailPage";
import LegalNoticePage from "./pages/LegalNoticePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ResultsPage from "./pages/ResultsPage";
import TermsPage from "./pages/TermsPage";
import AdminGamesPage from "./pages/AdminGamesPage";
import AdminMessagesPage from "./pages/AdminMessagesPage";
import AdminRequestsPage from "./pages/AdminRequestsPage";
import AdminTeamsPage from "./pages/AdminTeamsPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Navigate to="/matchs" replace /> },
      { path: "matchs", element: <UpcomingGamesPage /> },
      { path: "my-account", element: <AccountPage /> },
      { path: "contact", element: <ContactPage /> },
      { path: "become-contributor", element: <ContactPage /> },
      { path: "matchs/:id", element: <GameDetailPage /> },
      { path: "cgu", element: <LegalNoticePage /> },
      { path: "sign-in", element: <LoginPage /> },
      { path: "sign-up", element: <RegisterPage /> },
      { path: "results", element: <ResultsPage /> },
      { path: "terms-of-us", element: <TermsPage /> },
      {
        path: "admin",
        children: [
          { path: "scores", element: <AdminScoresPage /> },
          { path: "matchs", element: <AdminGamesPage /> },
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
