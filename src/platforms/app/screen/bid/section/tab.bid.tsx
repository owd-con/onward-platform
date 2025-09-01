import { useEffect, useState } from "react";
import { useOrderRequest } from "@/services/order/request/hooks";
import type { OrderRequest } from "@/services/types";

import EmptySection from "@/platforms/app/components/empty";
import LoadingDock from "@/platforms/app/components/loading";
import { IconBoxReceipt } from "@/platforms/app/components/vector";

import { IconSearch } from "@/assets/icons";
import { Button, Input } from "@/components";

import CardRequest from "./card";

const TabBidContent = () => {
  const { getOrderRequest, getOrderRequestResult } = useOrderRequest();
  const [data, setData] = useState<OrderRequest[]>([]);
  const [search, setSearch] = useState<string>("");

  useEffect(() => {
    if (getOrderRequestResult.isLoading) return;

    // kalau search kosong → langsung fetch (ga usah debounce)
    if (search === "") {
      getOrderRequest({ status: "active" });
      return;
    }

    // kalau ada search → pakai debounce
    const handler = setTimeout(() => {
      getOrderRequest({ search, status: "active" });
    }, 500);

    return () => clearTimeout(handler);
  }, [search]);

  useEffect(() => {
    if (getOrderRequestResult.isSuccess) {
      setData(getOrderRequestResult?.data?.data);
    }
  }, [getOrderRequestResult]);

  if (getOrderRequestResult.isFetching || getOrderRequestResult.isLoading) {
    return <LoadingDock />;
  }

  if (getOrderRequestResult.isSuccess && (!data || data?.length === 0)) {
    return (
      <EmptySection
        icon={<IconBoxReceipt className="text-primary" />}
        title="You don’t have any active request"
        show={getOrderRequestResult?.isSuccess && (data?.length === 0 || !data)}
      />
    );
  }

  return (
    <div className="flex-1 flex flex-col min-h-0">
      <div className="my-3">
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

      <div className="flex-1 w-full min-h-0 overflow-y-auto scrollbar-hide space-y-3">
        {data?.map((d, i) => (
          <CardRequest
            data={d}
            view={"active"}
            key={i}
            reload={() => getOrderRequest({ search, status: "active" })}
          />
        ))}
      </div>
    </div>
  );
};

export default TabBidContent;
