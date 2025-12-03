import { useEffect, useState } from "react";
import { HiDocumentText } from "react-icons/hi2";
import { useSelector } from "react-redux";

import {
  IconHub,
  IconInvoiceCheck,
  IconReceiptDone,
  IconReceiptUnpaid,
} from "@/assets/icons";
import { Tabs, type TabsItem } from "@/components";

import { useOrder } from "@/services/order/hooks";
import type { RootState } from "@/services/store";
import type { OrderDashboard, OrderRequest } from "@/services/types";

import TabOrderContent from "./section/tab.order";
import TabRequestContent from "./section/tab.request";

import { capitalizeFirst } from "@/utils/common";
import CountCard from "../../components/countCard";
import { Page } from "../../components/layout";
import MapContainer from "../../components/maps/maps";
import TabBidsContent from "./section/tab.bid";

const DashboardScreen = () => {
  const UserState = useSelector((state: RootState) => state.auth.session);
  const { getOrderDashboard, getOrderDashboardResult } = useOrder();

  const [tab, setTab] = useState(
    UserState?.user.usergroup_name === "carrier" ? "bids" : "request"
  );
  const [data, setData] = useState<OrderDashboard>({});
  const [selectedData, setSelectedData] = useState<OrderRequest>({});

  const mapFocus = (order: OrderRequest) => {
    setSelectedData(order);
  };

  const stats = [
    {
      icon: <HiDocumentText size={30} className="text-base-content/80" />,
      title: "Active Request",
      count: data?.summary?.active_request ?? 0,
      // visible: UserState?.user.usergroup_name === "shipper",
      visible: UserState?.user.usergroup_name !== "carrier",
    },
    {
      icon: <HiDocumentText size={30} className="text-base-content/80" />,
      title: "Submitted Bids",
      count: data?.summary?.submitted_bids ?? 0,
      // visible: UserState?.user.usergroup_name === "carrier",
      visible: UserState?.user.usergroup_name !== "shipper",
    },
    {
      icon: <IconHub className="h-[30px] w-[30px]" />,
      title: "Complete Bid",
      count: (data?.summary?.complete_bid || data?.summary?.completed_bid) ?? 0,
    },
    {
      icon: <IconReceiptDone className="h-[30px] w-[30px]" />,
      title: "Active Orders",
      count: data?.summary?.active_orders ?? 0,
      // visible: UserState?.user.usergroup_name === "shipper",
      visible: true,
    },
    {
      icon: <IconReceiptUnpaid className="h-[30px] w-[30px]" />,
      title: "Unpaid Invoice",
      count: data?.summary?.unpaid_invoice ?? 0,
      // visible: UserState?.user.usergroup_name === "shipper",
      visible: UserState?.user.usergroup_name !== "carrier",
    },
    {
      icon: <IconInvoiceCheck className="h-[30px] w-[30px]" />,
      title: "Total Request",
      count: data?.summary?.total_request ?? 0,
      // visible: UserState?.user.usergroup_name === "carrier",
      visible: false,
    },
    {
      icon: <IconHub className="h-[30px] w-[30px]" />,
      title: "Winning Bids",
      count: data?.summary?.total_request ?? 0,
      visible: UserState?.user.usergroup_name === "carrier",
      // visible: true,
    },
  ];

  const items: TabsItem[] = [
    {
      label: (
        <div className="transition-all duration-300 ease-in-out peer-checked:scale-105">
          Active Request
        </div>
      ),
      value: "request",
      content: (
        <TabRequestContent
          data={data?.active_request ?? []}
          result={getOrderDashboardResult}
          onMouseEnter={(item) => mapFocus(item)}
        />
      ),
      visible: UserState?.user.usergroup_name !== "carrier",
    },
    {
      label: (
        <div className="transition-all duration-300 ease-in-out peer-checked:scale-105">
          Submitted Bids
        </div>
      ),
      value: "bids",
      content: (
        <TabBidsContent
          data={data?.submitted_bids ?? []}
          result={getOrderDashboardResult}
          onMouseEnter={(item) => mapFocus(item)}
        />
      ),
      visible: UserState?.user.usergroup_name !== "shipper",
    },
    {
      label: (
        <div className="transition-all duration-300 ease-in-out peer-checked:scale-105">
          Active Order
        </div>
      ),
      value: "order",
      content: (
        <TabOrderContent
          data={data?.active_order ?? []}
          result={getOrderDashboardResult}
          onMouseEnter={(item) => mapFocus(item)}
        />
      ),
      visible: true,
    },
  ];

  useEffect(() => {
    getOrderDashboard();
  }, []);

  useEffect(() => {
    if (getOrderDashboardResult?.isSuccess) {
      setData(getOrderDashboardResult?.data?.data);
    }
  }, [getOrderDashboardResult]);

  return (
    <Page className="h-full flex flex-col min-h-0">
      <Page.Header
        title={`Welcome to Onward, ${capitalizeFirst(
          UserState?.user?.first_name as string
        )}`}
        titleClassName="!text-2xl"
        subtitle="See the latest updates, so you never miss a step."
      />

      <Page.Body className="flex-1 flex flex-col space-y-3 lg:space-y-6 min-h-0">
        <div className="grid grid-cols-1 lg:grid-cols-4 w-full gap-2 lg:gap-5">
          {stats.map((s, i) => {
            if (s?.visible === false) return null;

            return (
              <CountCard
                key={i}
                icon={s.icon}
                title={s.title}
                count={s.count}
              />
            );
          })}
        </div>

        <div className="bg-base-100 rounded-xl p-4 shadow-sm flex-1 flex min-h-0 gap-5">
          <div className="flex flex-col w-full lg:w-1/3 lg:border lg:p-4 border-base-300 rounded-md shadow-xs">
            <h2 className="font-semibold mb-3">Recent activities</h2>
            <Tabs
              value={tab}
              onChange={setTab}
              items={items}
              tabClass="flex-1 py-2 lg:py-0 group"
              activeClass="font-semibold"
              variant="boxed"
              contentClass="min-h-0 overflow-y-auto mt-2 !border-0 scrollbar-hide h-full w-full"
            />
          </div>
          <div className="rounded-md p-4 border border-base-300 flex-1 hidden lg:block">
            <MapContainer
              data={
                (tab === "order"
                  ? data?.active_order
                  : UserState?.user.usergroup_name === "shipper"
                  ? data?.active_request
                  : data.submitted_bids) ?? []
              }
              result={getOrderDashboardResult}
              selectedData={selectedData}
              render="dashboard"
            />
          </div>
        </div>
      </Page.Body>
    </Page>
  );
};
export default DashboardScreen;
