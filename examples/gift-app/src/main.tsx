import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { PrivyProvider } from "@privy-io/react-auth";
import { App } from "./App";
import "./styles/global.css";

const privyAppId = import.meta.env.VITE_PRIVY_APP_ID;
if (!privyAppId || privyAppId === "your-privy-app-id") {
  throw new Error(
    "Set VITE_PRIVY_APP_ID in examples/gift-app/.env to your Privy App ID (same one used by the server)"
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <PrivyProvider
      appId={privyAppId}
      config={{
        loginMethods: ["email"],
        appearance: { theme: "dark" },
      }}
    >
      <App />
    </PrivyProvider>
  </StrictMode>
);
