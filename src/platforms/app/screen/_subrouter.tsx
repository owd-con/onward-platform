import BidScreen from "./bid";
import SettingScreen from "./setting";
import CompaniesScreen from "./companies";
import BillingScreen from "./billing";
import RequestScreen from "./request";
import OrderScreen from "./orders";
import MessageScreen from "./messages";
import DashboardScreen from "./dashboard";

const routes = [
  { path: "/dashboard", element: DashboardScreen },
  { path: "/message", element: MessageScreen },
  { path: "/orders", element: OrderScreen },
  { path: "/request", element: RequestScreen },
  { path: "/billings", element: BillingScreen },
  { path: "/companies", element: CompaniesScreen },
  { path: "/settings", element: SettingScreen },
  { path: "/bid", element: BidScreen, hidden: "shipper" },
];

export default routes;
