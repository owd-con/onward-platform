import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import type { RootState } from "@/services/store";

export function useNavigator() {
  const isAuthenticated = useSelector(
    (state: RootState) => state.auth.authenticated
  );
  const navigate = useNavigate();

  return (path: string) => {
    if (isAuthenticated) {
      navigate(path);
    } else {
      navigate("/auth/unified");
    }
  };
}
