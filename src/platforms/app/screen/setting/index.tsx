import { useState } from "react";
import { Page } from "../../components/layout";
import { Tabs, type TabsItem } from "@/components";
import TabContentProfile from "./section/tab.content.profile";
import TabContentPassword from "./section/tab.content.password";
import TabContentCompany from "./section/tab.content.company";

const SettingScreen = () => {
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
    {
      label: "Password & Security",
      value: "password",
      content: <TabContentPassword />,
    },
  ];

  return (
    <Page className="h-full flex flex-col min-h-0">
      <Page.Header
        title="Settings"
        subtitle="Verify and manage all your account & business information"
      />
      <Page.Body className="flex flex-col lg:flex-row flex-1 space-y-6 lg:space-y-0 min-h-0 lg:gap-5">
        <div className="bg-base-100 rounded-xl p-4 shadow-sm flex-1 flex min-h-0 gap-5">
          <Tabs
            value={tab}
            onChange={setTab}
            items={items}
            tabWrapperClass="flex-col lg:flex-row"
            tabClass="py-2 lg:py-0"
            variant="boxed"
            activeClass="font-semibold"
            className="flex-1 flex flex-col min-h-0"
            contentClass="flex-1 flex flex-col min-h-0 !border-0"
          />
        </div>
      </Page.Body>
    </Page>
  );
};
export default SettingScreen;
