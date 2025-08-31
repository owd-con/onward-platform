import BillingScreen from "./billing";
import CompaniesScreen from "./companies";
import DashboardScreen from "./dashboard";
import MessageScreen from "./messages";
import OrderScreen from "./orders";
import RequestScreen from "./request";
import SettingScreen from "./setting";

const routes = [
  { path: "/dashboard", element: DashboardScreen },
  { path: "/message/:id", element: MessageScreen },
  { path: "/message", element: MessageScreen },
  { path: "/orders", element: OrderScreen },
  { path: "/request", element: RequestScreen },
  { path: "/billings", element: BillingScreen },
  { path: "/companies", element: CompaniesScreen },
  { path: "/settings", element: SettingScreen },
];

export default routes;
