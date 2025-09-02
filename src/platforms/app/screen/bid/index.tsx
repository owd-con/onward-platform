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

function labelIndicator(label: string, value: number) {
  return (
    <div className='flex items-center'>
      <span>{label}</span>
      <span className='badge group-checked:bg-amber-300 bg-base-content text-base-100 badge-xs ml-1'>
        {value}
      </span>
    </div>
  );
}

const BidScreen = () => {
  const User = useSelector((state: RootState) => state.userProfile.user);
  const fallback = useSelector((state: RootState) => state.utils?.fallback);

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
      icon: <HiDocumentText size={30} className='text-base-content/80' />,
      title: "Submitted Bids",
      count: submittedCount,
    },
    {
      icon: <IconHub className='h-[30px] w-[30px]' />,
      title: "Winning Bids",
      count: winningCount,
    },
  ];

  useEffect(() => {
    showBidCount();
  }, []);

  useEffect(() => {
    showBidCount();

    if (fallback != "" && fallback !== tab) {
      setTab(fallback);
    }
  }, [fallback]);

  return (
    <Page className='h-full flex flex-col min-h-0'>
      <Page.Header
        title='Bid'
        subtitle='Propose active request in our Shipper’s network that fit with you'
      />
      <Page.Body className='flex flex-col lg:flex-row flex-1 space-y-6 lg:space-y-0 min-h-0 lg:gap-5'>
        <div className='bg-base-100 rounded-xl p-4 shadow-sm flex-1 flex min-h-0 gap-5'>
          <Tabs
            value={tab}
            onChange={setTab}
            items={items}
            tabWrapperClass='flex-col lg:flex-row'
            tabClass='py-2 lg:py-0 group'
            variant='boxed'
            activeClass='font-semibold'
            className='flex-1 flex flex-col min-h-0'
            contentClass='flex-1 flex flex-col min-h-0 !border-0'
          />
        </div>
        <div className='w-full lg:w-md space-y-4'>
          {User?.is_verified ? (
            <Alert
              className='!border-warning !text-warning-content mb-3'
              appearance='soft'
              title='Verify your email'
              variant='warning'
              message='Please verify your email to create shipment requests and manage orders.'
            >
              <Button
                className='rounded-2xl'
                shape='block'
                size='sm'
                variant='warning'
              >
                Verify now
              </Button>
            </Alert>
          ) : (
            <div className='flex flex-col gap-4'>
              <div className='bg-base-100 rounded-xl p-4 shadow-sm w-full gap-4 flex flex-col'>
                <div className='flex place-items-center gap-3'>
                  <div className='h-12 w-12'>
                    <img
                      // src={
                      //   User?.company && User?.company?.logo !== ""
                      //     ? `url(${User?.company?.logo})`
                      //     : "/images/no-image.png"
                      // }
                      src='/images/no-image.png'
                      className='object-center h-full w-full'
                    />
                  </div>
                  <div>
                    <div className='font-bold text-base leading-6'>{`{User Company Name}`}</div>
                    <div className='text-sm leading-5 font-normal text-base-content/70'>{`{User Company type}`}</div>
                  </div>
                </div>

                <Badge variant='primary' appearance='soft' className='!w-full'>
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
