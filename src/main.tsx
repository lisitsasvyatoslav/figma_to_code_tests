import "@radix-ui/themes/styles.css";

import React from "react";
import ReactDOM from "react-dom/client";
import { Theme } from "@radix-ui/themes";
import { LoginPrototype } from "./LoginPrototype";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Theme accentColor="blue">
      <LoginPrototype />
    </Theme>
  </React.StrictMode>,
);
