import { Navigate, Route, Routes } from "react-router-dom";

import LandingRouter from "@/platforms/landing/router";

function App() {
  return (
    <Routes>
      <Route path="/*" element={<LandingRouter />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
