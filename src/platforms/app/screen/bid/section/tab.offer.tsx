import { useEffect, useState } from "react";

import { useOrderOffer } from "@/services/order/offer/hooks";
import type { OrderRequest } from "@/services/types";

import EmptySection from "@/platforms/app/components/empty";
import LoadingDock from "@/platforms/app/components/loading";
import { IconBoxReceipt } from "@/platforms/app/components/vector";

import { IconSearch } from "@/assets/icons";
import { Button, Input } from "@/components";

import CardRequest from "./card";

const TabOfferContent = ({ status }: { status?: string }) => {
  const { getOrderRequestOffer, getOrderRequestOfferResult } = useOrderOffer();
  const [search, setSearch] = useState<string>("");
  const [data, setData] = useState<OrderRequest[]>([]);

  useEffect(() => {
    if (getOrderRequestOfferResult.isLoading) return;

    // kalau search kosong → langsung fetch (ga usah debounce)
    if (search === "") {
      getOrderRequestOffer({ status });
      return;
    }

    // kalau ada search → pakai debounce
    const handler = setTimeout(() => {
      getOrderRequestOffer({ search, status });
    }, 500);

    return () => clearTimeout(handler);
  }, [search, status]);

  useEffect(() => {
    if (getOrderRequestOfferResult.isSuccess) {
      setData(getOrderRequestOfferResult?.data?.data);
    }
  }, [getOrderRequestOfferResult]);

  if (
    getOrderRequestOfferResult.isFetching ||
    getOrderRequestOfferResult.isLoading
  ) {
    return <LoadingDock />;
  }

  const isEmpty =
    getOrderRequestOfferResult.isSuccess && (!data || data.length === 0);

  const isError = getOrderRequestOfferResult.isError;

  if (isEmpty || isError) {
    return (
      <EmptySection
        icon={<IconBoxReceipt className="text-primary" />}
        title="You don’t have any active request"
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

      <div className="w-full min-h-0 h-full overflow-y-auto scrollbar-hide space-y-3">
        {data?.map((d, i) => (
          <CardRequest
            data={d}
            view={status}
            key={i}
            reload={() => getOrderRequestOffer({ search, status })}
          />
        ))}
      </div>
    </div>
  );
};

export default TabOfferContent;
