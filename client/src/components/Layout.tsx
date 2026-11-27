import { Outlet } from "react-router";

function Layout() {
  return (
    <main className="mx-auto max-w-5xl p-4">
      <Outlet />
    </main>
  );
}

export default Layout;
