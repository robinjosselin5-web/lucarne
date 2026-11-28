import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router";
import "./i18n";
import router from "./router";

import "@fontsource/nunito/800.css";
import "@fontsource/nunito/900.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "./index.css";

const rootElement = document.getElementById("root");
if (rootElement == null) {
  throw new Error(`Your HTML Document should contain a <div id="root"></div>`);
}

createRoot(rootElement).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
