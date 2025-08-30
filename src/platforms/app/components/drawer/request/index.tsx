import { Button, Drawer } from "@/components";
import { type FC, useEffect, useState } from "react";

import { RequestDetailBody, RequestDetailHeader } from "./detail";
import RequestOffer from "./offer";
import { useOrderRequest } from "@/services/order/request/hooks";
import type { OrderRequest } from "@/services/types";
import { HiArrowLeft } from "react-icons/hi2";

type DetailDrawerProps = {
  id: string;
  onClose: () => void;
};

const DetailDrawer: FC<DetailDrawerProps> = ({ id, onClose }) => {
  const { showOrderRequest, showOrderRequestResult } = useOrderRequest();
  const [data, setData] = useState<OrderRequest | null>(null);

  const [view, setView] = useState<string>("detail");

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
    <Drawer className="w-xl " open={true} onClose={onClose}>
      <Button
        size="sm"
        styleType="link"
        onClick={onClose}
        className="mt-2 !text-base-content"
      >
        <HiArrowLeft /> Close
      </Button>

      <div className="flex flex-col h-[calc(100vh-30px)] text-xs bg-base">
        <div className="flex-1 flex flex-col py-6 space-y-6 bg-base min-h-0">
          <RequestDetailHeader data={data} />

          <div className="bg-base-200 border-t border-b border-base-300 px-6 py-2 flex justify-start gap-2">
            <Button
              size="xs"
              variant="primary"
              className={
                view === "detail" ? "bg-primary text-primary-content" : ""
              }
              styleType="ghost"
              onClick={() => changeView("detail")}
            >
              Details
            </Button>
            <Button
              size="xs"
              variant="primary"
              className={
                view === "offer" ? "bg-primary text-primary-content" : ""
              }
              styleType="ghost"
              onClick={() => changeView("offer")}
            >
              See Offers
            </Button>
          </div>

          {/* scroll aktif di sini */}
          <div className="flex-1 overflow-y-auto min-h-0 scrollbar-hide">
            {view === "detail" ? (
              <RequestDetailBody data={data} />
            ) : (
              <RequestOffer id={id} />
            )}
          </div>
        </div>
      </div>
    </Drawer>
  );
};

export default DetailDrawer;
