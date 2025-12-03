import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";

import { Tabs, type TabsItem } from "@/components";

import type { RootState } from "@/services/store";
import { useOrderBid } from "@/services/order/bid/hooks";

import { Page } from "../../components/layout";
import { labelIndicator } from "../../components/utils";
import { useDrawerDetail } from "../../components/drawer";

import TabBidPool from "./section/tab.pool";
import TabBidSubmitted from "./section/tab.submitted";
import TabBidWinning from "./section/tab.winning";

const BidScreen = () => {
  const fallback = useSelector((state: RootState) => state.utils?.fallback);
  const [params] = useSearchParams();

  const { show } = useDrawerDetail();

  const { showBidCount, showBidCountResult } = useOrderBid();
  const [tab, setTab] = useState("active");

  const submittedCount = showBidCountResult?.data?.data?.submitted || 0;
  const winningCount = showBidCountResult?.data?.data?.winning || 0;

  const items: TabsItem[] = [
    {
      label: (
        <div className="px-4 transition-all duration-300 ease-in-out peer-checked:scale-105 ">
          Bid Pool
        </div>
      ),
      value: "active",
      content: <TabBidPool />,
    },
    {
      label: labelIndicator("Submitted Bids", submittedCount),
      value: "submitted",
      content: <TabBidSubmitted />,
    },
    {
      label: labelIndicator("Winning Bids", winningCount),
      value: "completed",
      content: <TabBidWinning />,
    },
  ];

  useEffect(() => {
    showBidCount();
  }, [fallback]);

  useEffect(() => {
    if (params.size > 0) {
      const tx = params.get("status");
      const idx = params.get("id");
      setTab(tx ?? "active");
      show({ id: idx as string, type: "bid" });
    }
  }, [params]);

  return (
    <Page className="h-full flex flex-col min-h-0">
      <Page.Header
        title="Bid"
        subtitle="Propose active request in our Shipper’s network that fit with you"
      />
      <Page.Body className="flex flex-col lg:flex-row flex-1 space-y-6 lg:space-y-0 min-h-0 lg:gap-5">
        <div className="bg-base-100 rounded-xl p-4 shadow-sm flex-1 flex min-h-0 gap-5">
          <Tabs
            value={tab}
            onChange={setTab}
            items={items}
            tabWrapperClass="flex-col lg:flex-row"
            tabClass="py-2 lg:py-0 group"
            variant="boxed"
            className="flex-1 flex flex-col min-h-0"
            contentClass="flex-1 flex flex-col min-h-0 !border-0"
          />
        </div>
      </Page.Body>
    </Page>
  );
};
export default BidScreen;
