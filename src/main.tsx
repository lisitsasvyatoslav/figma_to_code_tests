import React from "react";
import ReactDOM from "react-dom/client";
import "@radix-ui/themes/styles.css";
import { Theme } from "@radix-ui/themes";
import { FinamBonusLanding } from "./FinamBonusLanding";
import "./app.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Theme accentColor="amber" grayColor="gray" radius="medium">
      <FinamBonusLanding />
    </Theme>
  </React.StrictMode>,
);
