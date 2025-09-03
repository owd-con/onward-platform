import { useEffect, useState } from "react";
import { HiDocumentText } from "react-icons/hi2";
import { MdVerified } from "react-icons/md";
import { useSelector } from "react-redux";

import { Alert, Badge, Button, Tabs, type TabsItem } from "@/components";

import { IconHub } from "@/assets/icons";
import type { RootState } from "@/services/store";

import { useOrderBid } from "@/services/order/bid/hooks";
import CountCard from "../../components/countCard";
import { Page } from "../../components/layout";

import TabBidPool from "./section/tab.pool";
import TabBidSubmitted from "./section/tab.submitted";
import TabBidWinning from "./section/tab.winning";
import { useNavigate } from "react-router-dom";

function labelIndicator(label: string, value: number) {
  return (
    <div className="flex items-center gap-2 px-4 transition-all duration-300 ease-in-out peer-checked:scale-105 ">
      <span>{label}</span>
      <Badge
        size="xs"
        className="transition-colors duration-300 group-has-[input:checked]:bg-base-content/80 group-has-[input:checked]:border-base-content/80"
      >
        {value}
      </Badge>
    </div>
  );
}

const BidScreen = () => {
  const Profile = useSelector((state: RootState) => state.userProfile);
  const fallback = useSelector((state: RootState) => state.utils?.fallback);
  const navigate = useNavigate();

  const { showBidCount, showBidCountResult } = useOrderBid();
  const [tab, setTab] = useState("active");

  const submittedCount = showBidCountResult?.data?.data?.submitted || 0;
  const winningCount = showBidCountResult?.data?.data?.winning || 0;

  const items: TabsItem[] = [
    {
      label: "Bid Pool",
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

  const stats = [
    {
      icon: <HiDocumentText size={30} className="text-base-content/80" />,
      title: "Submitted Bids",
      count: submittedCount,
    },
    {
      icon: <IconHub className="h-[30px] w-[30px]" />,
      title: "Winning Bids",
      count: winningCount,
    },
  ];

  useEffect(() => {
    showBidCount();
  }, [fallback]);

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
        <div className="w-full lg:w-md space-y-4">
          <div className="flex flex-col gap-4">
            {!Profile?.company?.is_verified ? (
              <Alert
                className="!border-warning !text-warning-content"
                appearance="soft"
                title="Verify your business"
                variant="warning"
                message="In order to make a bid, you have to verify your business first."
              >
                <Button
                  className="rounded-2xl"
                  shape="block"
                  size="sm"
                  variant="warning"
                  onClick={() => navigate("/a/settings")}
                >
                  Verify now
                </Button>
              </Alert>
            ) : (
              <div className="bg-base-100 rounded-xl p-4 shadow-sm w-full gap-4 flex flex-col">
                <div className="flex place-items-center gap-3">
                  <div className="h-12 w-12">
                    <img
                      // src={
                      //   User?.company && User?.company?.logo !== ""
                      //     ? `url(${User?.company?.logo})`
                      //     : "/images/no-image.png"
                      // }
                      src="/images/no-image.png"
                      className="object-center h-full w-full"
                    />
                  </div>
                  <div>
                    <div className="font-bold text-base leading-6">
                      {Profile.company?.name}
                    </div>
                    <div className="text-sm leading-5 font-normal text-base-content/70">
                      {Profile.company?.entities}
                    </div>
                  </div>
                </div>

                <Badge variant="primary" appearance="soft" className="!w-full">
                  <MdVerified /> Bussiness verified
                </Badge>
              </div>
            )}
            {stats.map((s, i) => (
              <CountCard
                key={i}
                icon={s.icon}
                title={s.title}
                count={s.count}
              />
            ))}
          </div>
        </div>
      </Page.Body>
    </Page>
  );
};
export default BidScreen;
