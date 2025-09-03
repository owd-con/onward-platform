import { useEffect, useState } from "react";
import { HiPlus } from "react-icons/hi2";
import { useSelector } from "react-redux";

import { Alert, Button, Tabs, type TabsItem } from "@/components";

import type { RootState } from "@/services/store";
import { IconBoxWing } from "@/assets/icons";

import EmptySection from "../../components/empty";
import TabRequestContent from "./section/tab.content";
import { Page } from "../../components/layout";
import { useLocation } from "react-router-dom";
import { useDrawerDetail } from "../../components/drawer";

const RequestScreen = () => {
  const UserState = useSelector((state: RootState) => state.userProfile.user);
  const location = useLocation();

  const { show } = useDrawerDetail();

  const [tab, setTab] = useState("active");

  const items: TabsItem[] = [
    {
      label: "Request List",
      value: "active",
      content: <TabRequestContent status="active" />,
    },
    {
      label: "Approved Request",
      value: "approved",
      content: <TabRequestContent status="approved" />,
    },
    {
      label: "Pending Payments",
      value: "accepted",
      content: <TabRequestContent status="accepted" />,
    },
    {
      label: "Request History",
      value: "completed",
      content: <TabRequestContent status="completed" />,
    },
  ];

  useEffect(() => {
    if (location?.state?.from === "notification") {
      show({ id: location?.state?.id as string, type: "request" });
    }
  }, [location]);

  return (
    <Page className="h-full flex flex-col min-h-0">
      <Page.Header
        title="Request"
        subtitle="Create and manage all your shipment request"
        action={
          <Button>
            <HiPlus /> Create Shipment Request
          </Button>
        }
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
        <div className="bg-base-100 rounded-xl p-4 shadow-sm w-full lg:w-md lg:h-fit space-y-4">
          <div className="border-b-2 border-base-300 border-dashed pb-4">
            <div className="text-xl font-bold leading-8">
              Reminders & Updates
            </div>
            <p className="text-sm font-normal leading-5 text-base-content/50">
              Stay informed with the latest actions you need to take
            </p>
          </div>

          <div>
            {!UserState?.is_verified ? (
              <Alert
                className="!border-warning !text-warning-content mb-3"
                appearance="soft"
                title="Verify your email"
                variant="warning"
                message="Please verify your email to create shipment requests and manage orders."
              >
                <Button
                  className="rounded-2xl"
                  shape="block"
                  size="sm"
                  variant="warning"
                >
                  Verify now
                </Button>
              </Alert>
            ) : (
              <EmptySection
                icon={
                  <IconBoxWing className="[--color-1:theme(colors.gray.500)] [--color-2:theme(colors.gray.300)] [--color-3:theme(colors.gray.700)]" />
                }
                title="It’s empty now"
              />
            )}
          </div>
        </div>
      </Page.Body>
    </Page>
  );
};
export default RequestScreen;
