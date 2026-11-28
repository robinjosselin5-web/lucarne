import { Outlet } from "react-router";
import Footer from "./Footer";
import Header from "./Header";

function Layout() {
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
