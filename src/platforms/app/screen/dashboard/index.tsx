import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { HiDocumentText } from "react-icons/hi2";

import { Tabs, type TabsItem } from "@/components";
import { IconHub, IconReceiptDone, IconReceiptUnpaid } from "@/assets/icons";

import type { RootState } from "@/services/store";
import { useOrder } from "@/services/order/hooks";
import type { OrderDashboard } from "@/services/types";

import TabOrderContent from "./section/tab.order";
import TabRequestContent from "./section/tab.request";

import { Page } from "../../components/layout";
import CountCard from "../../components/countCard";

const DashboardScreen = () => {
  const UserState = useSelector((state: RootState) => state.auth.session);
  const { getOrderDashboard, getOrderDashboardResult } = useOrder();

  const [tab, setTab] = useState("request");
  const [data, setData] = useState<OrderDashboard>({});

  const stats = [
    {
      icon: <HiDocumentText size={30} className="text-base-content/80" />,
      title: "Active Request",
      count: data?.summary?.active_request ?? 0,
    },
    {
      icon: <IconReceiptDone className="h-[30px] w-[30px]" />,
      title: "Active Orders",
      count: data?.summary?.active_orders ?? 0,
    },
    {
      icon: <IconHub className="h-[30px] w-[30px]" />,
      title: "Complete Bid",
      count: data?.summary?.completed_bid ?? 0,
    },
    {
      icon: <IconReceiptUnpaid className="h-[30px] w-[30px]" />,
      title: "Unpaid Invoice",
      count: data?.summary?.unpaid_invoice ?? 0,
    },
  ];

  const items: TabsItem[] = [
    {
      label: "Active Request",
      value: "request",
      content: (
        <TabRequestContent
          data={data?.active_request ?? []}
          result={getOrderDashboardResult}
        />
      ),
    },
    {
      label: "Active Order",
      value: "order",
      content: (
        <TabOrderContent
          data={data?.active_order ?? []}
          result={getOrderDashboardResult}
        />
      ),
    },
  ];

  useEffect(() => {
    getOrderDashboard({});
  }, []);

  useEffect(() => {
    if (getOrderDashboardResult?.isSuccess) {
      setData(getOrderDashboardResult?.data?.data);
    }
  }, [getOrderDashboardResult]);

  return (
    <Page className="h-full flex flex-col min-h-0">
      <Page.Header>
        <div>
          <h1 className="text-2xl font-bold leading-8 flex gap-1">
            Welcome to Onward,
            <div className="!capitalize"> {UserState?.user?.first_name}</div>
          </h1>
          <p className="text-sm font-normal leading-5 text-base-content/50">
            See the latest updates, so you never miss a step.
          </p>
        </div>
      </Page.Header>

      <Page.Body className="flex-1 flex flex-col space-y-6 min-h-0">
        <div className="grid grid-cols-2 lg:grid-cols-4 w-full gap-5">
          {stats.map((s, i) => (
            <CountCard key={i} icon={s.icon} title={s.title} count={s.count} />
          ))}
        </div>

        <div className="bg-base-100 rounded-xl p-4 shadow-sm flex-1 flex min-h-0 gap-5">
          <div className="flex flex-col w-full lg:w-1/3 border p-4 border-base-300 rounded-md shadow-xs">
            <h2 className="font-semibold mb-3">Recent activities</h2>
            <Tabs
              value={tab}
              onChange={setTab}
              items={items}
              className="flex-1 min-h-0 !bg-base-200 !shadow-none !rounded-xl !p-0 "
              tabClass="flex-1 mt-1 mx-1"
              variant="boxed"
              contentClass="min-h-0 overflow-y-auto !p-0 mt-1 !border-0 scrollbar-hide h-full"
            />
          </div>
          <div className="rounded-md p-4 border border-base-300 flex-1">
            map
          </div>
        </div>
      </Page.Body>
    </Page>
  );
};
export default DashboardScreen;
