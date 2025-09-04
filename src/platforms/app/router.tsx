import {
  HiAdjustmentsVertical,
  HiBell,
  HiChatBubbleLeftRight,
  HiClipboardDocument,
  HiClipboardDocumentList,
  HiDocumentText,
  HiMiniCreditCard,
  HiPower,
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
import { useEffect, useState } from "react";
import NotificationList from "./components/notification";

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
  const Auth = useSelector((state: RootState) => state.auth);
  const Profile = useSelector((state: RootState) => state.userProfile);
  const counterMessage = useSelector((state: RootState) => state.chat?.counter);
  const counterNotification = useSelector(
    (state: RootState) => state.notifications?.unread
  );

  const [open, setOpen] = useState<boolean>(false);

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
      hidden: Profile?.user?.usergroup?.name === "shipper",
    },
    {
      label: "Request",
      onClick: () => navigate("/a/request"),
      active: !!useMatch("/a/request/*"),
      icon: <HiClipboardDocument size={18} />,
      hidden: Profile?.user?.usergroup?.name === "carrier",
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
      label: "Settings",
      onClick: () => navigate("/a/settings"),
      active: !!useMatch("/a/settings/*"),
      icon: <HiAdjustmentsVertical size={18} />,
    },
  ];

  useEffect(() => {
    if (!Auth?.session?.access_token) return;
    ws.connect(Auth?.session?.access_token);
  }, [Auth]);

  return (
    <div className='flex w-full min-h-screen h-auto lg:h-screen lg:overflow-hidden '>
      <aside className='w-64 bg-secondary border-r border-white hidden lg:flex flex-col space-y-5'>
        <div className='flex flex-col items-center mt-4'>
          <div className='bg-primary shadow rounded-full p-2 h-10 w-10'>
            <img
              src={Logo}
              alt='Logo'
              className='object-center cursor-pointer'
              onClick={() => navigate("/")}
            />
          </div>
        </div>

        <div className='flex flex-1'>
          <Menu
            items={menuOverview}
            className='bg-transparent text-base-100 w-full gap-1'
            inactiveClass='py-2'
            activeClass='bg-base-200/10 py-2'
            size='md'
          />
        </div>

        <div className='flex flex-col p-3 '>
          <div className='space-y-1 mb-3 border-t border-base-100/20 pt-2'>
            {/* <Dropdown
              open={true}
              position="top"
              trigger={

              }
              contentClassName="min-w-100 w-full min-h-64 h-full !p-0 overflow-hidden flex-1"
              className="w-full"
            >
              <NotificationList />
            </Dropdown> */}

            <div
              className='flex place-items-center place-content-between py-2 px-2 hover:bg-base-200/10 rounded-xl cursor-pointer w-full'
              onClick={() => setOpen(!open)}
            >
              <div className='flex gap-2 place-items-center text-base-100 text-sm'>
                <HiBell size={18} />
                Notification
              </div>
              {counterNotification > 0 && (
                <Badge variant='error' size='sm'>
                  {counterNotification}
                </Badge>
              )}
            </div>

            <div
              className='flex place-items-center place-content-between py-2 px-2 hover:bg-base-200/10 rounded-xl cursor-pointer'
              onClick={() => navigate("/a/message")}
            >
              <div className='flex gap-2 place-items-center text-base-100 text-sm'>
                <HiChatBubbleLeftRight size={18} />
                Messages
              </div>
              {counterMessage > 0 && (
                <Badge variant='error' size='sm'>
                  {counterMessage}
                </Badge>
              )}
            </div>

            <div
              className='flex place-items-center place-content-between py-2 px-2 rounded-xl cursor-pointer hover:bg-base-100/20 group text-error'
              onClick={() => dispatch(signout())}
            >
              <div className='flex gap-2 place-items-center text-sm group-hover:text-base-100'>
                <HiPower size={18} />
                Log Out
              </div>
            </div>
          </div>
          <div className='flex place-items-center px-4 py-2 bg-base-100/5 rounded-xl text-base-100 gap-3 w-full'>
            <Avatar
              placeholder={!Profile?.user?.avatar}
              size='sm'
              mask='circle'
              status='online'
              className='capitalize !text-base-100'
              src={Profile?.user?.avatar}
            >
              {Profile?.user?.username?.[0] ?? ""}
            </Avatar>
            <div>
              <div className='font-bold text-base leading-6 capitalize'>
                {Profile?.user?.first_name} {Profile?.user?.last_name}
              </div>
              <div className='font-normal text-sm leading-5 capitalize'>
                {Profile?.user?.usergroup?.name}
              </div>
            </div>
          </div>
        </div>
      </aside>

      <main className='bg-base-200 w-full flex-1 min-h-screen h-auto lg:h-screen relative'>
        <aside
          className={`
    absolute h-full bg-base-100 z-[999]
    shadow-[2px_0_4px_-2px_rgba(0,0,0,0.3)]
    transition-all duration-300 ease-in-out overflow-hidden
    ${open ? "w-80" : "w-0"}
  `}
        >
          <NotificationList onClose={() => setOpen(!open)} />
        </aside>

        <Navbar className='flex lg:hidden bg-secondary'>
          <div className='flex w-full items-center !text-base-100'>
            <Navbar.MobileToggle items={menuOverview} />
            <Navbar.Brand>
              <div className='bg-primary shadow rounded-full p-2 h-10 w-10'>
                <img src={Logo} alt='Logo' className='object-center' />
              </div>
            </Navbar.Brand>
            <Navbar.Actions className='gap-3'>
              <Dropdown
                position='end'
                trigger={
                  <Avatar
                    status='online'
                    className='uppercase'
                    placeholder={!Profile?.user?.avatar}
                    size='xs'
                    mask='circle'
                    variant='primary'
                    src={Profile?.user?.avatar}
                  >
                    {Profile?.user?.username?.[0] ?? ""}
                  </Avatar>
                }
                contentClassName='min-w-46 !p-0'
              >
                <div
                  className='py-3 px-4 flex place-items-center place-content-between !text-base-content hover:bg-base-200 cursor-pointer'
                  onClick={() => setOpen(!open)}
                >
                  <div className='flex gap-2 place-items-center text-sm'>
                    <HiBell size={18} />
                    Notification
                  </div>
                </div>
                <div
                  className='py-3 px-4 flex place-items-center place-content-between !text-base-content hover:bg-base-200 cursor-pointer'
                  onClick={() => navigate("/a/message")}
                >
                  <div className='flex gap-2 place-items-center text-sm'>
                    <HiChatBubbleLeftRight size={18} />
                    Messages
                  </div>
                  {counterMessage > 0 && (
                    <Badge variant='error' size='sm'>
                      {counterMessage}
                    </Badge>
                  )}
                </div>
                <div
                  className='py-3 px-4 flex place-items-center place-content-between !text-base-content hover:bg-base-200 cursor-pointer'
                  onClick={() => dispatch(signout())}
                >
                  <div className='flex gap-2 place-items-center text-sm text-error'>
                    <HiPower size={18} />
                    Log Out
                  </div>
                </div>
              </Dropdown>
            </Navbar.Actions>
          </div>
        </Navbar>

        <Routes>
          {routes.map((r, i) => {
            if (r.hidden === Profile?.user?.usergroup?.name) {
              return;
            }
            return <Route key={i} path={r.path} element={<r.element />} />;
          })}
          <Route path='*' element={<Navigate to='/a/dashboard' replace />} />
        </Routes>
      </main>
    </div>
  );
};

export default AppRouter;
