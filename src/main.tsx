import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { registerClientComponents } from "jsxrpc/client";

import App from "./App.tsx";
import "./index.css";

import { Counter } from "./components/counter.tsx";

export const clientRegistry = registerClientComponents({
  Counter,
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
