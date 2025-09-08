import { useEffect, useState } from "react";

import { IconSearch } from "@/assets/icons";
import { Button, Input, Tabs, type TabsItem } from "@/components";
import { useOrder } from "@/services/order/hooks";
import type { OrderRequest } from "@/services/types";

import { Page } from "../../components/layout";
import MapContainer from "../../components/maps/maps";

import type { RootState } from "@/services/store";
import { useSelector } from "react-redux";
import { FooterAction } from "./section/footer.action";
import TabOrderContent from "./section/tab.content";
import { useSearchParams } from "react-router-dom";

const OrderScreen = () => {
  const Company = useSelector((state: RootState) => state.userProfile.company);
  const [params] = useSearchParams();

  const { getOrder, getOrderResult, showOrder, showOrderResult } = useOrder();

  const [search, setSearch] = useState<string>("");
  const [tab, setTab] = useState("active");
  const [data, setData] = useState<OrderRequest[]>([]);
  const [selectedData, setSelectedData] = useState<OrderRequest>({});

  const mapFocus = (order: OrderRequest) => {
    setSelectedData(order);
  };

  useEffect(() => {
    if (getOrderResult.isLoading) return;

    // kalau search kosong → langsung fetch (ga usah debounce)
    if (search === "") {
      getOrder({ document_status: tab });
      return;
    }

    // kalau ada search → pakai debounce
    const handler = setTimeout(() => {
      getOrder({ search, status: tab });
    }, 500);

    return () => clearTimeout(handler);
  }, [search, tab]);

  useEffect(() => {
    if (getOrderResult.isSuccess) {
      setData(getOrderResult?.data?.data);
      setSelectedData({});
    }
  }, [getOrderResult]);

  const refresh = () => {
    getOrder({ document_status: tab }); // re-fetch current tab
    setSelectedData({}); // optional: clear map focus
  };

  const items: TabsItem[] = [
    {
      label: (
        <div className="transition-all duration-300 ease-in-out peer-checked:scale-105">
          Active Order
        </div>
      ),
      value: "active",
      content: (
        <TabOrderContent
          data={data}
          result={getOrderResult}
          onClick={(item) => mapFocus(item)}
        />
      ),
    },
    {
      label: (
        <div className="transition-all duration-300 ease-in-out peer-checked:scale-105">
          Closed Order
        </div>
      ),
      value: "completed",
      content: (
        <TabOrderContent
          data={data}
          result={getOrderResult}
          onClick={(item) => mapFocus(item)}
        />
      ),
    },
  ];

  const paramOnClick = (id: string) => {
    showOrder({id: id});
  }

  useEffect(() => {
    if (params.size > 0) {
      const tx = params.get("status");
      const idx = params.get("id");
      setTab(tx ?? "active");
      paramOnClick(idx??"")
    }
  }, [params]);

  useEffect(() => {
    if (showOrderResult?.isSuccess) {
      mapFocus(showOrderResult?.data?.data)
    }
  }, [showOrderResult, getOrderResult])

  return (
    <Page className="h-full flex flex-col min-h-0">
      <Page.Header
        title="Orders"
        subtitle="Monitor and manage all your ongoing order"
      />
      <Page.Body className="flex flex-col lg:flex-row flex-1 space-y-6 lg:space-y-0 min-h-0 lg:gap-5">
        <div className="flex flex-col w-full lg:w-1/3 lg:border border-base-300 shadow-xs bg-base-100 rounded-xl overflow-hidden">
          <Tabs
            value={tab}
            onChange={setTab}
            items={items}
            tabClass="flex-1 py-2 lg:py-0 group"
            tabWrapperClass="mx-4 mt-4"
            variant="boxed"
            activeClass="font-semibold"
            contentClass="flex-1 flex flex-col min-h-0 !border-0"
          >
            <div className="px-4 py-3 border-b border-base-300">
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari"
                className="!rounded-xl"
                prefix={<IconSearch className="h-5 w-5" />}
                suffix={
                  search && (
                    <Button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSearch("");
                      }}
                      variant="error"
                      shape="circle"
                      size="xs"
                      styleType="soft"
                      className="text-error hover:text-base-100 !p-0"
                    >
                      &times;
                    </Button>
                  )
                }
              />
            </div>
          </Tabs>
        </div>
        <div className="p-4 border border-base-300 flex-1 hidden lg:block bg-base-100 rounded-xl">
          <MapContainer
            data={data}
            result={getOrderResult}
            selectedData={selectedData}
            render="order"
            footer={({ data }) => (
              <FooterAction
                data={data}
                asShipper={Company?.type === "shipper"}
                onConfirm={refresh}
              />
            )}
          />
        </div>
      </Page.Body>
    </Page>
  );
};
export default OrderScreen;
