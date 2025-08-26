import ExploreScreen from "./explore";
import AboutUsScreen from "./about";
import ConnectScreen from "./connect";
import FAQScreen from "./faq";
import LandingPage from "./home";

const routes = [
{ path: "/", element: LandingPage },
{ path: "/faq", element: FAQScreen },
{ path: "/connect", element: ConnectScreen },
{ path: "/about-us", element: AboutUsScreen },
{ path: "/explore", element: ExploreScreen }
];

export default routes;
