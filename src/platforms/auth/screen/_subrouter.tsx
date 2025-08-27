import SignUpScreen from "./signup";
import UnifiedScreen from "./unified";
import LoginScreen from "./login";

const routes = [
{ path: "/login", element: LoginScreen },
{ path: "/unified", element: UnifiedScreen },
{ path: "/signup", element: SignUpScreen }
];

export default routes;
