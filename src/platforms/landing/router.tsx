import {
  Avatar,
  Badge,
  Button,
  Dropdown,
  Footer,
  Menu,
  Navbar,
  type MenuItem,
} from "@/components";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import {
  Navigate,
  Route,
  Routes,
  useMatch,
  useNavigate,
} from "react-router-dom";
import { LanguageSwitch } from "./components/ui/languageSwitch";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "@/services/store";
import { signout } from "@/services/auth/slice";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import {
  HiAdjustmentsVertical,
  HiBell,
  HiChatBubbleLeftRight,
  HiCheckBadge,
  HiClipboardDocument,
  HiClipboardDocumentList,
  HiDocumentText,
  HiMiniCreditCard,
  HiPower,
  HiRectangleGroup,
} from "react-icons/hi2";
import { ws } from "@/services/ws/client";
import NotificationList from "../app/components/notification";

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

const LandingRouter = () => {
  const Auth = useSelector((state: RootState) => state.auth);
  const counterMessage = useSelector((state: RootState) => state.chat?.counter);
  const Profile = useSelector((state: RootState) => state.userProfile);

  const dispatch = useDispatch<AppDispatch>();
  const { t } = useTranslation("menu");

  const items = t("items", {
    returnObjects: true,
  }) as string[];

  const navigate = useNavigate();

  const [open, setOpen] = useState<boolean>(false);

  const menuItems: MenuItem[] = [
    {
      label: items[0],
      // label: "Beranda",
      onClick: () => navigate("/"),
      active: !!useMatch("/"),
    },
    {
      label: items[1],
      onClick: () => navigate("/about-us"),
      active: !!useMatch("/about-us"),
    },
    {
      label: items[2],
      onClick: () => navigate("/connect"),
      active: !!useMatch("/connect/*"),
    },
    {
      label: items[3],
      onClick: () => navigate("/faq"),
      active: !!useMatch("/faq"),
    },
  ];

  const dropdownMenu: MenuItem[] = [
    {
      label: "Dashboard",
      onClick: () => navigate("/a/dashboard"),
      icon: <HiRectangleGroup size={18} />,
    },
    {
      label: "Bid",
      onClick: () => navigate("/a/bid"),
      icon: <HiClipboardDocumentList size={18} />,
      hidden: Profile?.user?.usergroup?.name === "shipper",
    },
    {
      label: "Request",
      onClick: () => navigate("/a/request"),
      icon: <HiClipboardDocument size={18} />,
      hidden: Profile?.user?.usergroup?.name === "carrier",
    },
    {
      label: "Orders",
      onClick: () => navigate("/a/orders"),
      icon: <HiDocumentText size={18} />,
    },
    {
      label: "Billing & Payments",
      onClick: () => navigate("/a/billings"),
      icon: <HiMiniCreditCard size={18} />,
    },
    {
      label: "Settings",
      onClick: () => navigate("/a/settings"),
      icon: <HiAdjustmentsVertical size={18} />,
    },
  ];

  useEffect(() => {
    if (!Auth?.session?.access_token) return;
    ws.connect(Auth?.session?.access_token);
  }, [Auth]);

  return (
    <>
      <Navbar className="z-20 relative border-b border-base-100">
        <div className="mx-auto flex lg:w-6xl w-full items-center ">
          <Navbar.MobileToggle items={menuItems} />
          <Navbar.Brand>
            <img
              src="/images/logogram.png"
              alt="onward"
              className="h-12 cursor-pointer"
              onClick={() => navigate("/")}
            />
          </Navbar.Brand>
          <Navbar.Navigation>
            <Menu
              horizontal
              className="!bg-transparent gap-5 hover:!bg-transparent"
              items={menuItems}
              activeClass="bg-transparent relative before:absolute before:h-1 before:w-1/3 before:bg-primary before:bottom-0 before:left-3 before:rounded-full text-primary"
              inactiveClass="hover:!bg-transparent relative "
            />
          </Navbar.Navigation>
          <Navbar.Actions className="gap-3">
            <LanguageSwitch />

            {Auth.authenticated ? (
              <>
                <Dropdown
                  position="left"
                  trigger={
                    <div className="flex items-center justify-center h-8 w-8 cursor-pointer bg-base-300 rounded-full">
                      <HiBell size={18} />
                    </div>
                  }
                  contentClassName="min-w-64 flex flex-1 min-h-0 h-150 !p-0 overflow-hidden"
                >
                  <div className="w-full flex-1 min-h-0 h-full ">
                    <NotificationList />
                  </div>
                </Dropdown>
                <Dropdown
                  position="end"
                  trigger={
                    <Avatar
                      status="online"
                      className="uppercase"
                      placeholder={!Profile?.user?.avatar}
                      src={Profile?.user?.avatar}
                      size="xs"
                      mask="circle"
                      variant="primary"
                    >
                      {Auth.session?.user?.username?.[0] ?? ""}
                    </Avatar>
                  }
                  contentClassName="min-w-54 !p-0"
                >
                  <div className="px-4 py-2 border-b border-base-300">
                    <p className="text-base capitalize">
                      Hi,{" "}
                      <b>
                        {Profile.user?.first_name}{" "}
                        {Profile.user?.is_verified && (
                          <HiCheckBadge className="text-primary" />
                        )}
                      </b>
                    </p>
                    {Profile.user?.usergroup?.name === "carrier" && (
                      <span className="flex place-items-center gap-2">
                        {Profile.company?.is_verified && (
                          <HiCheckBadge className="text-primary" />
                        )}
                        {Profile.company?.name}, {Profile.company?.entities}
                      </span>
                    )}
                  </div>
                  {dropdownMenu.map((menu, i) => {
                    if (menu.hidden) {
                      return null;
                    }

                    return (
                      <div
                        key={i}
                        className="py-3 px-4 flex place-items-center place-content-between !text-base-content hover:bg-base-200 cursor-pointer"
                        onClick={() => menu?.onClick?.(menu)}
                      >
                        <div className="flex gap-2 place-items-center text-sm">
                          {menu.icon}
                          {menu.label}
                        </div>
                      </div>
                    );
                  })}

                  <div
                    className="py-3 px-4 flex place-items-center place-content-between !text-base-content hover:bg-base-200 cursor-pointer"
                    onClick={() => navigate("/a/message")}
                  >
                    <div className="flex gap-2 place-items-center text-sm">
                      <HiChatBubbleLeftRight size={18} />
                      Messages
                    </div>
                    {counterMessage > 0 && (
                      <Badge variant="error" size="sm">
                        {counterMessage}
                      </Badge>
                    )}
                  </div>
                  <div
                    className="py-3 px-4 flex place-items-center place-content-between !text-base-content hover:bg-base-200 cursor-pointer"
                    onClick={() => dispatch(signout())}
                  >
                    <div className="flex gap-2 place-items-center text-sm text-error">
                      <HiPower size={18} />
                      Log Out
                    </div>
                  </div>
                </Dropdown>
              </>
            ) : (
              <Button
                variant="primary"
                styleType="outline"
                size="sm"
                onClick={() => navigate("/auth/unified")}
              >
                Sign in
              </Button>
            )}
          </Navbar.Actions>
        </div>
      </Navbar>

      <main>
        <aside
          className={`
            absolute h-full bg-base-100 z-50
            shadow-[2px_0_4px_-2px_rgba(0,0,0,0.3)]
            transition-all duration-300 ease-in-out overflow-hidden
            ${open ? "w-80" : "w-0"}
          `}
        >
          <NotificationList onClose={() => setOpen(!open)} />
        </aside>

        <Routes>
          {routes.map((r, i) => (
            <Route key={i} path={r.path} element={<r.element />} />
          ))}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer className="bg-secondary min-h-80 text-base-100 flex flex-col place-items-center place-content-center py-10 lg:pb-0">
        <div className="flex flex-col lg:flex-row lg:place-items-center place-content-between w-full lg:w-6xl border-b border-base-100/10 pb-5 lg:pb-10 space-y-5 ">
          <div className="px-3 lg:px-0">
            <img src="/images/logotype-white.png" />
          </div>

          <div>
            <Menu
              className="bg-transparent ps-0 ms-0"
              horizontal
              items={menuItems}
              activeClass="bg-base-100/5"
            />
          </div>

          <div className="flex gap-4 px-3 lg:px-0">
            <FaFacebook className="h-5 w-5" />
            <FaInstagram className="h-5 w-5" />
            <FaXTwitter className="h-5 w-5" />
            <FaLinkedin className="h-5 w-5" />
            <FaYoutube className="h-5 w-5" />
          </div>
        </div>
        <div className="flex flex-col lg:flex-row lg:gap-10 place-items-center text-sm opacity-50 ">
          {/* <div className="flex gap-4 order-first lg:order-last">
            <Button
              size="sm"
              styleType="link"
              className="text-base-100/80 !p-0"
              onClick={() => window.open("/privacy-policy", "_blank")}
            >
              Privacy Policy
            </Button>
            <Button
              size="sm"
              styleType="link"
              className="text-base-100/80 !p-0"
            >
              Terms of Service
            </Button>
            <Button
              size="sm"
              styleType="link"
              className="text-base-100/80 !p-0"
            >
              Cookies Settings
            </Button>
          </div> */}
          <span className="order-last lg:order-none">
            © 2025 Onward. All rights reserved.
          </span>
        </div>
      </Footer>
    </>
  );
};

export default LandingRouter;
