import {
  Avatar,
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
  const dispatch = useDispatch<AppDispatch>();

  const navigate = useNavigate();
  const AuthState = useSelector((state: RootState) => state.auth);

  const menuItems: MenuItem[] = [
    {
      label: "Beranda",
      onClick: () => navigate("/"),
      active: !!useMatch("/"),
    },
    {
      label: "Tentang Kami",
      onClick: () => navigate("/about-us"),
      active: !!useMatch("/about-us"),
    },
    {
      label: "Onward Connect",
      onClick: () => navigate("/connect"),
      active: !!useMatch("/connect/*"),
    },
    {
      label: "FAQ",
      onClick: () => navigate("/faq"),
      active: !!useMatch("/faq"),
    },
  ];

  return (
    <>
      <Navbar className="z-20 relative border-b border-base-100">
        <div className="mx-auto flex lg:w-6xl w-full items-center ">
          <Navbar.MobileToggle items={menuItems} />
          <Navbar.Brand>
            <img src="/images/logogram.png" alt="onward" className="h-12" />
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
            {AuthState.authenticated ? (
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
                    {AuthState.session?.user?.username?.[0] ?? ""}
                  </Avatar>
                }
                contentClassName="min-w-46 !p-0"
              >
                <div
                  className="py-3 px-1 hover:bg-base-200 cursor-pointer"
                  onClick={() => navigate("/a/dashboard", { replace: true })}
                >
                  App
                </div>
                <div
                  className="py-3 px-1 hover:bg-base-200 cursor-pointer"
                  onClick={() => dispatch(signout())}
                >
                  Log Out
                </div>
              </Dropdown>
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
      <Routes>
        {routes.map((r, i) => (
          <Route key={i} path={r.path} element={<r.element />} />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer className="bg-secondary min-h-80 text-base-100 flex flex-col place-items-center place-content-center py-10 lg:pb-0">
        <div className="flex flex-col lg:flex-row lg:place-items-center place-content-between w-full lg:w-6xl border-b border-base-100/10 pb-5 lg:pb-10 space-y-5 ">
          <div className="px-3 lg:px-0">
            <img src="/images/logotype-white.png" />
          </div>

          <div>
            <Menu
              className="bg-transparent ps-0 ms-0"
              horizontal
              items={[
                { label: "Cara Kerja" },
                { label: "Untuk Shipper" },
                { label: "Untuk Carrier" },
                { label: "Tentang" },
              ]}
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
          <div className="flex gap-4 order-first lg:order-last">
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
          </div>
          <span className="order-last lg:order-none">
            © 2025 Onward. All rights reserved.
          </span>
        </div>
      </Footer>
    </>
  );
};

export default LandingRouter;
