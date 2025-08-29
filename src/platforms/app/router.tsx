import { useSelector } from "react-redux";
import {
  Routes,
  Route,
  Navigate,
  useNavigate,
  useMatch,
} from "react-router-dom";
import {
  HiAdjustmentsVertical,
  HiBell,
  HiChatBubbleLeftRight,
  HiClipboardDocument,
  HiDocumentText,
  HiMiniBuildingOffice,
  HiMiniCreditCard,
  HiRectangleGroup,
} from "react-icons/hi2";

import Logo from "@/assets/logo_dark.svg";
import { Avatar, Badge, Menu, type MenuItem } from "@/components";
import type { RootState } from "@/services/store";

interface RouteConfig<T = unknown> {
  path: string;
  element: React.ComponentType<T>;
}

const pages = import.meta.glob<{ default: RouteConfig[] }>(
  "./**/*_subrouter.tsx",
  { eager: true }
);
const routes: RouteConfig[] = Object.values(pages).flatMap(
  (mod) => mod.default || []
);

const AppRouter = () => {
  const navigation = useNavigate();
  const UserState = useSelector((state: RootState) => state.auth?.session);

  const menuOverview: MenuItem[] = [
    {
      label: "Dashboard",
      onClick: () => navigation("/a/dashboard"),
      active: !!useMatch("/a/dashboard"),
      icon: <HiRectangleGroup size={18} />,
    },
    {
      label: "Request",
      onClick: () => navigation("/a/request"),
      active: !!useMatch("/a/request/*"),
      icon: <HiClipboardDocument size={18} />,
    },
    {
      label: "Orders",
      onClick: () => navigation("/a/orders"),
      active: !!useMatch("/a/orders/*"),
      icon: <HiDocumentText size={18} />,
    },
    {
      label: "Billing & Payments",
      onClick: () => navigation("/a/billings"),
      active: !!useMatch("/a/billings/*"),
      icon: <HiMiniCreditCard size={18} />,
    },
    {
      label: "Companies",
      onClick: () => navigation("/a/companies"),
      active: !!useMatch("/a/companies/*"),
      icon: <HiMiniBuildingOffice size={18} />,
    },
    {
      label: "Settings",
      onClick: () => navigation("/a/settings"),
      active: !!useMatch("/a/settings/*"),
      icon: <HiAdjustmentsVertical size={18} />,
    },
  ];

  return (
    <div className="flex w-full h-screen overflow-hidden">
      <aside className="w-64 bg-secondary border-r border-white lg:flex flex-col space-y-5">
        <div className="flex flex-col items-center mt-4">
          <div className="bg-primary shadow rounded-full p-2 h-10 w-10">
            <img src={Logo} alt="Logo" className="object-center" />
          </div>
        </div>

        <div className="flex flex-1">
          <Menu
            items={menuOverview}
            className="bg-transparent text-base-100 w-full gap-1"
            inactiveClass="py-2"
            activeClass="bg-base-200/10 py-2"
            size="md"
          />
        </div>

        <div className="flex flex-col p-3 ">
          <div className="mb-5 border-t border-base-100/20 pt-2">
            <div className="flex place-items-center place-content-between py-2 px-2 hover:bg-base-200/10 rounded-xl cursor-pointer">
              <div className="flex gap-2 place-items-center text-base-100 text-sm">
                <HiBell size={18} />
                Notifikasi
              </div>
              <Badge variant="error" size="sm">
                3
              </Badge>
            </div>
            <div className="flex place-items-center place-content-between py-2 px-2 hover:bg-base-200/10 rounded-xl cursor-pointer">
              <div className="flex gap-2 place-items-center text-base-100 text-sm">
                <HiChatBubbleLeftRight size={18} />
                Messages
              </div>
              <Badge variant="error" size="sm">
                3
              </Badge>
            </div>
          </div>
          <div className="flex place-items-center p-4 bg-base-100/5 rounded-xl text-base-100 gap-3 w-full">
            <Avatar
              placeholder
              size="xs"
              mask="circle"
              status="online"
              className="capitalize !text-base-100"
            >
              {UserState?.user.username?.[0] ?? ""}
            </Avatar>
            <div>
              <div className="font-bold text-base leading-6 capitalize">
                {UserState?.user.full_name}
              </div>
              <div className="font-normal text-sm leading-5 capitalize">
                {UserState?.user.usergroup_name}
              </div>
            </div>
          </div>
        </div>
      </aside>

      <main className="bg-base-200 w-full flex-1 h-screen">
        <Routes>
          {routes.map((r, i) => (
            <Route key={i} path={r.path} element={<r.element />} />
          ))}
          <Route path="*" element={<Navigate to="/a/dashboard" replace />} />
        </Routes>
      </main>
    </div>
  );
};

export default AppRouter;
