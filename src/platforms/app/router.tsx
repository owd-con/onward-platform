import {
  HiAdjustmentsVertical,
  HiBell,
  HiChatBubbleLeftRight,
  HiClipboardDocument,
  HiClipboardDocumentList,
  HiDocumentText,
  HiMiniBuildingOffice,
  HiMiniCreditCard,
  HiRectangleGroup,
} from "react-icons/hi2";
import { useDispatch, useSelector } from "react-redux";
import {
  Navigate,
  Route,
  Routes,
  useMatch,
  useNavigate,
} from "react-router-dom";

import Logo from "@/assets/logo_dark.svg";
import {
  Avatar,
  Badge,
  Dropdown,
  Menu,
  Navbar,
  type MenuItem,
} from "@/components";
import { signout } from "@/services/auth/slice";
import type { AppDispatch, RootState } from "@/services/store";
import { ws } from "@/services/ws/client";
import { useEffect } from "react";
import EmptySection from "./components/empty";
import { IconBoxReceipt } from "./components/vector";

interface RouteConfig<T = unknown> {
  path: string;
  element: React.ComponentType<T>;
  hidden?: string;
}

const pages = import.meta.glob<{ default: RouteConfig[] }>(
  "./**/*_subrouter.tsx",
  { eager: true }
);
const routes: RouteConfig[] = Object.values(pages).flatMap(
  (mod) => mod.default || []
);

const AppRouter = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const UserState = useSelector((state: RootState) => state.auth?.session);
  const counterMessage = useSelector((state: RootState) => state.chat?.counter);

  const menuOverview: MenuItem[] = [
    {
      label: "Dashboard",
      onClick: () => navigate("/a/dashboard"),
      active: !!useMatch("/a/dashboard"),
      icon: <HiRectangleGroup size={18} />,
    },
    {
      label: "Bid",
      onClick: () => navigate("/a/bid"),
      active: !!useMatch("/a/bid/*"),
      icon: <HiClipboardDocumentList size={18} />,
      hidden: UserState?.user.usergroup_name === "shipper",
    },
    {
      label: "Request",
      onClick: () => navigate("/a/request"),
      active: !!useMatch("/a/request/*"),
      icon: <HiClipboardDocument size={18} />,
      hidden: UserState?.user.usergroup_name === "carrier",
    },
    {
      label: "Orders",
      onClick: () => navigate("/a/orders"),
      active: !!useMatch("/a/orders/*"),
      icon: <HiDocumentText size={18} />,
    },
    {
      label: "Billing & Payments",
      onClick: () => navigate("/a/billings"),
      active: !!useMatch("/a/billings/*"),
      icon: <HiMiniCreditCard size={18} />,
    },
    {
      label: "Companies",
      onClick: () => navigate("/a/companies"),
      active: !!useMatch("/a/companies/*"),
      icon: <HiMiniBuildingOffice size={18} />,
    },
    {
      label: "Settings",
      onClick: () => navigate("/a/settings"),
      active: !!useMatch("/a/settings/*"),
      icon: <HiAdjustmentsVertical size={18} />,
    },
  ];

  useEffect(() => {
    if (!UserState?.access_token) return;
    ws.connect(UserState?.access_token);
  }, [UserState]);

  return (
    <div className="flex w-full min-h-screen h-auto lg:h-screen lg:overflow-hidden">
      <aside className="w-64 bg-secondary border-r border-white hidden lg:flex flex-col space-y-5">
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
            <Dropdown
              open={true}
              position="right-center"
              trigger={
                <div className="flex place-items-center place-content-between py-2 px-2 hover:bg-base-200/10 rounded-xl cursor-pointer w-full">
                  <div className="flex gap-2 place-items-center text-base-100 text-sm">
                    <HiBell size={18} />
                    Notification
                  </div>
                  {/* <Badge variant="error" size="sm">
                    3
                  </Badge> */}
                </div>
              }
              contentClassName="min-w-100 w-full min-h-64 h-full !p-0 overflow-hidden flex-1"
              className="w-full"
            >
              <div className="flex flex-col flex-1 h-full min-h-0">
                <div className="px-4 py-3 border-b border-base-300 font-bold uppercase">
                  notification
                </div>

                <div className="flex-1 h-full min-h-0 overflow-auto">
                  <EmptySection
                    icon={<IconBoxReceipt />}
                    title="you dont have any notification"
                  />
                </div>

                {/* <div className="hover:bg-base-200 cursor-pointer py-3 px-4 !text-base-content">
                  list notification
                </div> */}
              </div>
            </Dropdown>

            <div
              className="flex place-items-center place-content-between py-2 px-2 hover:bg-base-200/10 rounded-xl cursor-pointer"
              onClick={() => navigate("/a/message")}
            >
              <div className="flex gap-2 place-items-center text-base-100 text-sm">
                <HiChatBubbleLeftRight size={18} />
                Messages
              </div>
              {counterMessage > 0 && (
                <Badge variant="error" size="sm">
                  {counterMessage}
                </Badge>
              )}
            </div>
          </div>
          <Dropdown
            position="top"
            trigger={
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
            }
            contentClassName="min-w-4 w-full !p-0 overflow-hidden"
          >
            <div
              className="py-3 px-4 !text-base-content hover:bg-base-200 cursor-pointer"
              onClick={() => dispatch(signout())}
            >
              Log Out
            </div>
          </Dropdown>
        </div>
      </aside>

      <main className="bg-base-200 w-full flex-1 min-h-screen h-auto lg:h-screen">
        <Navbar className="flex lg:hidden bg-secondary">
          <div className="flex w-full items-center !text-base-100">
            <Navbar.MobileToggle items={menuOverview} />
            <Navbar.Brand>
              <div className="bg-primary shadow rounded-full p-2 h-10 w-10">
                <img src={Logo} alt="Logo" className="object-center" />
              </div>
            </Navbar.Brand>
            <Navbar.Actions className="gap-3">
              <Dropdown
                position="end"
                trigger={
                  <Avatar
                    status="online"
                    className="uppercase"
                    placeholder
                    size="xs"
                    mask="circle"
                    variant="primary"
                  >
                    {UserState?.user?.username?.[0] ?? ""}
                  </Avatar>
                }
                contentClassName="min-w-46 !p-0"
              >
                <div
                  className="py-3 px-1 !text-base-content hover:bg-base-200 cursor-pointer"
                  onClick={() => dispatch(signout())}
                >
                  Log Out
                </div>
              </Dropdown>
            </Navbar.Actions>
          </div>
        </Navbar>

        <Routes>
          {routes.map((r, i) => {
            if (r.hidden === UserState?.user.usergroup_name) {
              return;
            }
            return <Route key={i} path={r.path} element={<r.element />} />;
          })}
          <Route path="*" element={<Navigate to="/a/dashboard" replace />} />
        </Routes>
      </main>
    </div>
  );
};

export default AppRouter;
