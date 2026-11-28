import { Navigate, createBrowserRouter } from "react-router";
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

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Navigate to="/games" replace /> },
      { path: "games", element: <UpcomingGamesPage /> },
      { path: "my-account", element: <AccountPage /> },
      { path: "contact", element: <ContactPage /> },
      { path: "become-contributor", element: <ContributorRequestPage /> },
      { path: "games/:id", element: <GameDetailPage /> },
      { path: "legal-notice", element: <LegalNoticePage /> },
      { path: "sign-in", element: <LoginPage /> },
      { path: "sign-up", element: <RegisterPage /> },
      { path: "results", element: <ResultsPage /> },
      { path: "terms", element: <TermsPage /> },
      {
        path: "admin",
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
