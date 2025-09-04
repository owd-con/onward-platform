import { Tabs, type TabsItem } from "@/components";
import type { RootState } from "@/services/store";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useLocation, useSearchParams } from "react-router-dom";
import { Page } from "../../components/layout";
import TabContentCompany from "./section/tab.content.company";
import TabContentPassword from "./section/tab.content.password";
import TabContentProfile from "./section/tab.content.profile";
import TabContentVerification from "./section/tab.content.verification";

const SettingScreen = () => {
  const Company = useSelector((state: RootState) => state.userProfile.company);
  const location = useLocation();
  const [params] = useSearchParams();

  const [tab, setTab] = useState("profile");

  const items: TabsItem[] = [
    {
      label: "Profile Information",
      value: "profile",
      content: <TabContentProfile />,
    },
    {
      label: "Company Information",
      value: "company",
      content: <TabContentCompany />,
    },
    !Company?.is_verified &&
    (Company?.verify_status === "pending" ||
      Company?.verify_status === "rejected")
      ? {
          label: "Verification",
          value: "verification",
          content: <TabContentVerification />,
        }
      : null,
    {
      label: "Password & Security",
      value: "password",
      content: <TabContentPassword />,
    },
  ].filter(Boolean) as TabsItem[];

  useEffect(() => {
    if (location.state?.tab) {
      const found = items.some((it) => it.value === location.state.tab);
      if (found) {
        setTab(location.state.tab);
      }
    }
  }, [location, items]);

  useEffect(() => {
    if (params.size > 0) {
      const tx = params.get("status");
      setTab(tx ?? "profile");
    }
  }, [params]);

  return (
    <Page className='h-full flex flex-col min-h-0'>
      <Page.Header
        title='Settings'
        subtitle='Verify and manage all your account & business information'
      />
      <Page.Body className='flex flex-col lg:flex-row flex-1 space-y-6 lg:space-y-0 min-h-0 lg:gap-5'>
        <div className='bg-base-100 rounded-xl p-4 shadow-sm flex-1 flex min-h-0 gap-5'>
          <Tabs
            value={tab}
            onChange={setTab}
            items={items}
            tabWrapperClass='flex-col lg:flex-row'
            tabClass='py-2 lg:py-0'
            variant='boxed'
            activeClass='font-semibold'
            className='flex-1 flex flex-col min-h-0'
            contentClass='flex-1 flex flex-col min-h-0 !border-0'
          />
        </div>
      </Page.Body>
    </Page>
  );
};
export default SettingScreen;
