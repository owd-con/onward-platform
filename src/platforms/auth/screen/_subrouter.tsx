import SignUpScreen from "./signup";
import UnifiedScreen from "./unified";
import LoginScreen from "./login";
import ForgotScreen from "./forgot-password";
import ResetPassword from "./reset-password";

const routes = [
  { path: "/login", element: LoginScreen },
  { path: "/unified", element: UnifiedScreen },
  { path: "/signup", element: SignUpScreen },
  { path: "/lost-password", element: ForgotScreen },
  { path: "/reset-password", element: ResetPassword },
];

export default routes;
