import CreateScreen from "./request/create";
import BidScreen from "./bid";
import BillingScreen from "./billing";
import DashboardScreen from "./dashboard";
import MessageScreen from "./messages";
import OrderScreen from "./orders";
import RequestScreen from "./request";
import SettingScreen from "./setting";

const routes = [
  { path: "/dashboard", element: DashboardScreen },
  { path: "/message", element: MessageScreen },
  { path: "/message/:id", element: MessageScreen },
  { path: "/orders", element: OrderScreen },
  { path: "/request", element: RequestScreen, hidden: "carrier" },
  { path: "/billings", element: BillingScreen },
  { path: "/settings", element: SettingScreen },
  { path: "/bid", element: BidScreen, hidden: "shipper" },
  { path: "/request/create", element: CreateScreen, hidden: "carrier" },
];

export default routes;
