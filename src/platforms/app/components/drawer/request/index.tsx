import { Badge, Button, Drawer, Tabs, type TabsItem } from "@/components";
import { type FC, useEffect, useState } from "react";
import { HiArrowLeft } from "react-icons/hi2";

import { useOrderRequest } from "@/services/order/request/hooks";
import type { OrderRequest } from "@/services/types";

import { RequestDetailBody, RequestDetailHeader } from "./detail";

import LoadingDock from "../../loading";
import RequestOffer from "./offer";

type DetailDrawerProps = {
  id: string;
  onClose: () => void;
};

const DetailDrawer: FC<DetailDrawerProps> = ({ id, onClose }) => {
  const { showOrderRequest, showOrderRequestResult } = useOrderRequest();
  const [data, setData] = useState<OrderRequest | null>(null);

  const [view, setView] = useState<string>("detail");

  const items: TabsItem[] = [
    {
      label: "Information",
      value: "detail",
    },
    {
      label: (
        <div className="flex gap-2.5">
          Offer List{" "}
          {(data?.total_offers as number) > 0 && (
            <Badge size="xs">{data?.total_offers}</Badge>
          )}
        </div>
      ),
      value: "offer",
    },
  ];

  useEffect(() => {
    showOrderRequest({ id });
  }, [id]);

  useEffect(() => {
    if (showOrderRequestResult?.isSuccess) {
      setData(showOrderRequestResult?.data?.data);
    }
  }, [showOrderRequestResult]);

  const changeView = (v: string) => {
    setView(v);
  };

  if (!data) return null;

  return (
    <Drawer
      className="lg:w-xl w-full bg-base-100"
      open={true}
      onClose={onClose}
      closeOnOutsideClick={false}
    >
      <Button
        size="sm"
        styleType="link"
        onClick={onClose}
        className="mt-2 !text-base-content"
      >
        <HiArrowLeft /> Close
      </Button>

      <div className="flex flex-col h-[calc(100vh-30px)] text-xs ">
        {showOrderRequestResult.isLoading ||
        showOrderRequestResult.isFetching ? (
          <LoadingDock />
        ) : (
          <div className="flex-1 flex flex-col pt-6 space-y-6 min-h-0">
            <RequestDetailHeader data={data} />
            <Tabs
              size="sm"
              value={view}
              onChange={changeView}
              items={items}
              tabWrapperClass="flex-row border-b border-base-200 px-4 mb-5"
              tabClass="py-2 lg:py-0 "
              variant="bordered"
              className="h-full"
              activeClass="tab-active before:!border-success"
            >
              <div className="w-full overflow-y-auto scrollbar-hide space-y-3">
                {view === "detail" ? (
                  <RequestDetailBody data={data} />
                ) : (
                  <RequestOffer data={data} onClose={onClose} />
                )}
              </div>
            </Tabs>
          </div>
        )}
      </div>
    </Drawer>
  );
};

export default DetailDrawer;
