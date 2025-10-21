import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

document.documentElement.classList.add("dark");

import { setTheme } from "@tauri-apps/api/app";
setTheme?.("dark").catch(() => {});

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
