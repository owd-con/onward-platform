import RequestSuccessScreen from "./explore/success";
import LandingPage from "./home";

import AboutUsScreen from "./about";

import ConnectScreen from "./connect";
import ConnectRequestScreen from "./connect/request";

import FAQScreen from "./faq";

import ExploreScreen from "./explore";
import RequestScreen from "./explore/request";

import PrivacyScreen from "./doc/privacy";

import { withGuard } from "@/utils/guard";
import VerifyScreen from "./doc/verify";
import PrebookScreen from "./explore/prebook";

const GuardedRequestScreen = withGuard(RequestScreen, "/auth/unified");
const GuardedRequestSuccessScreen = withGuard(
  RequestSuccessScreen,
  "/auth/unified"
);
const GuardedPrebookScreen = withGuard(PrebookScreen, "/auth/unified");

const routes = [
  { path: "/", element: LandingPage },
  { path: "/faq", element: FAQScreen },
  { path: "/connect", element: ConnectScreen },
  { path: "/connect/request", element: ConnectRequestScreen },
  { path: "/about-us", element: AboutUsScreen },
  { path: "/explore", element: ExploreScreen },
  { path: "/explore/request", element: GuardedRequestScreen },
  { path: "/explore/request/success", element: GuardedRequestSuccessScreen },
  { path: "/explore/prebook/:id", element: GuardedPrebookScreen },
  { path: "/privacy-policy", element: PrivacyScreen },
  { path: "/verification/*", element: VerifyScreen },
];

export default routes;
