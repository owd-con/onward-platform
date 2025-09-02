import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { MdVerified } from "react-icons/md";
import { HiDocumentText } from "react-icons/hi2";

import { Alert, Badge, Button, Tabs, type TabsItem } from "@/components";

import type { RootState } from "@/services/store";
import { useOrder } from "@/services/order/hooks";
import { IconHub } from "@/assets/icons";

import { Page } from "../../components/layout";
import CountCard from "../../components/countCard";
import TabBidContent from "./section/tab.bid";
import TabOfferContent from "./section/tab.offer";

const BidScreen = () => {
  const User = useSelector((state: RootState) => state.userProfile.user);
  const { getOrderBidCount, getOrderBidCountResult } = useOrder();
  const [tab, setTab] = useState("active");

  const items: TabsItem[] = [
    {
      label: "Bid Pool",
      value: "active",
      content: <TabBidContent />,
    },
    {
      label: "Submitted Bids",
      value: "submitted",
      content: <TabOfferContent status="submitted" />,
    },
    {
      label: "Winning Bids",
      value: "completed",
      content: <TabOfferContent status="completed" />,
    },
  ];

  const stats = [
    {
      icon: <HiDocumentText size={30} className="text-base-content/80" />,
      title: "Submitted Bids",
      count: getOrderBidCountResult?.data?.data?.submitted_bids ?? 0,
    },
    {
      icon: <IconHub className="h-[30px] w-[30px]" />,
      title: "Winning Bids",
      count: getOrderBidCountResult?.data?.data?.completed_bid ?? 0,
    },
  ];

  useEffect(() => {
    getOrderBidCount();
  }, []);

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
            tabClass="py-2 lg:py-0"
            variant="boxed"
            activeClass="font-semibold"
            className="flex-1 flex flex-col min-h-0"
            contentClass="flex-1 flex flex-col min-h-0 !border-0"
          />
        </div>
        <div className="w-full lg:w-md space-y-4">
          {User?.is_verified ? (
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
            <div className="flex flex-col gap-4">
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
                    <div className="font-bold text-base leading-6">{`{User Company Name}`}</div>
                    <div className="text-sm leading-5 font-normal text-base-content/70">{`{User Company type}`}</div>
                  </div>
                </div>

                <Badge variant="primary" appearance="soft" className="!w-full">
                  <MdVerified /> Bussiness verified
                </Badge>
              </div>

              {stats.map((s, i) => (
                <CountCard
                  key={i}
                  icon={s.icon}
                  title={s.title}
                  count={s.count}
                />
              ))}
            </div>
          )}
        </div>
      </Page.Body>
    </Page>
  );
};
export default BidScreen;
