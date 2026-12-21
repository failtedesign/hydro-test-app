import "@failtedesign/react/failte.css";
import "@failtedesign/react/styles.css";

import { DsProvider } from "@failtedesign/react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Link } from "react-router";

import { App } from "./App";

createRoot(document.getElementById("app")!).render(
  <StrictMode>
    <BrowserRouter>
      <DsProvider linkComponent={Link}>
        <App />
      </DsProvider>
    </BrowserRouter>
  </StrictMode>,
);
