import { Navigate, Route, Routes } from "react-router-dom";

import LandingRouter from "@/platforms/landing/router";
import AuthRouter from "@/platforms/auth/router";
import AppRouter from "@/platforms/app/router";
import { withGuard } from "./utils/guard";

const GuardedAppRouter = withGuard(AppRouter, "/auth/unified");

function App() {
  return (
    <Routes>
      <Route path="/*" element={<LandingRouter />} />

      <Route path="/auth/*" element={<AuthRouter />} />

      <Route path="/a/*" element={<GuardedAppRouter />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
