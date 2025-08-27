import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import { Provider as StateProvider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { GoogleOAuthProvider } from "@react-oauth/google";

import { EnigmaProvider, ToastContainer } from "@/components";
import { persistor, store } from "@/services/store";

import App from "./App.tsx";
import "./theme/style.css";
import "./utils/i18n.ts";

const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <StateProvider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <GoogleOAuthProvider clientId={clientId}>
          <BrowserRouter>
            <EnigmaProvider>
              <ToastContainer />
              <App />
            </EnigmaProvider>
          </BrowserRouter>
        </GoogleOAuthProvider>
      </PersistGate>
    </StateProvider>
  </StrictMode>
);
