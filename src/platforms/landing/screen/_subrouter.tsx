import AboutUsScreen from "./about";
import ConnectScreen from "./connect";
import FAQScreen from "./faq";
import LandingPage from "./home";

const routes = [
  { path: "/", element: LandingPage },
  { path: "/faq", element: FAQScreen },
  { path: "/connect", element: ConnectScreen },
  { path: "/about-us", element: AboutUsScreen },
];

export default routes;
