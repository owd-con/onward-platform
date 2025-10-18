import { useEffect, useState } from "react";
import { HiPlus } from "react-icons/hi2";
import { useSelector } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";

import { Button, Tabs, type TabsItem } from "@/components";

import type { RootState } from "@/services/store";
import { useOrderBid } from "@/services/order/bid/hooks";

import { Page } from "../../components/layout";
import { useDrawerDetail } from "../../components/drawer";
import { labelIndicator } from "../../components/utils";

import TabActiveContent from "./section/tab.active";
import TabApproveContent from "./section/tab.approve";
import TabAcceptedContent from "./section/tab.accepted";
import TabCompleteContent from "./section/tab.complete";

const RequestScreen = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();

  const { show } = useDrawerDetail();
  const fallback = useSelector((state: RootState) => state.utils?.fallback);

  const { showBidCount, showBidCountResult } = useOrderBid();

  const [tab, setTab] = useState("active");

  const approvedCount = showBidCountResult?.data?.data?.approve || 0;
  const paendingPaymentsCount = showBidCountResult?.data?.data?.pending || 0;

  const items: TabsItem[] = [
    {
      label: (
        <div className="px-4 transition-all duration-300 ease-in-out peer-checked:scale-105 ">
          Request List
        </div>
      ),
      value: "active",
      content: <TabActiveContent />,
    },
    {
      label: labelIndicator("Approved Request", approvedCount),
      value: "approved",
      content: <TabApproveContent />,
    },
    {
      label: labelIndicator("Pending Payments", paendingPaymentsCount),
      value: "accepted",
      content: <TabAcceptedContent />,
    },
    {
      label: (
        <div className="px-4 transition-all duration-300 ease-in-out peer-checked:scale-105 ">
          Request History
        </div>
      ),
      value: "completed",
      content: <TabCompleteContent />,
    },
  ];

  useEffect(() => {
    showBidCount();
  }, [fallback]);

  useEffect(() => {
    if (params.size > 0) {
      const tx = params.get("status");
      const dx = params.get("drawer");
      const idx = params.get("id");
      setTab(tx ?? "active");

      if (idx) {
        show({ id: idx as string, type: dx ?? "request" });
      }
    }
  }, [params]);

  return (
    <Page className="h-full flex flex-col min-h-0">
      <Page.Header
        title="Request"
        subtitle="Create and manage all your shipment request"
        actionDisabled={false}
        action={
          <Button
            onClick={() => navigate("/a/request/create")}
            // disabled={!UserState?.is_verified}
          >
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
      </Page.Body>
    </Page>
  );
};
export default RequestScreen;
