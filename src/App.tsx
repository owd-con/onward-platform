import { Navigate, Route, Routes } from "react-router-dom";

import LandingRouter from "@/platforms/landing/router";
import AuthRouter from "@/platforms/auth/router";

function App() {
  return (
    <Routes>
      <Route path="/*" element={<LandingRouter />} />

      <Route path="/login/*" element={<AuthRouter />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
