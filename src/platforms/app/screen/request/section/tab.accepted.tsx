import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "@/services/store";

import { IconSearch } from "@/assets/icons";
import { Button, Input } from "@/components";

import EmptySection from "@/platforms/app/components/empty";
import LoadingDock from "@/platforms/app/components/loading";
import { IconBoxReceipt } from "@/platforms/app/components/vector";

import type { OrderRequest } from "@/services/types";
import { useOrderBid } from "@/services/order/bid/hooks";

import CardRequest from "./card";

const TabAcceptedContent = ({  }: { status?: string }) => {
  const fallback = useSelector((state: RootState) => state.utils?.fallback);

  const { getAccepted, getAcceptedResult } = useOrderBid();

  const [search, setSearch] = useState<string>("");
  const [data, setData] = useState<OrderRequest[]>([]);

  useEffect(() => {
    if (getAcceptedResult.isLoading) return;

    // kalau search kosong → langsung fetch (ga usah debounce)
    if (search === "") {
      getAccepted({});
      return;
    }

    // kalau ada search → pakai debounce
    const handler = setTimeout(() => {
      getAccepted({ search: search });
    }, 500);

    return () => clearTimeout(handler);
  }, [search, status]);

  useEffect(() => {
    if (getAcceptedResult.isSuccess) {
      setData(getAcceptedResult?.data?.data);
    }
  }, [getAcceptedResult]);

  useEffect(() => {
    if (fallback !== "") {
      getAccepted();
    }
  }, [fallback]);

  if (getAcceptedResult.isFetching || getAcceptedResult.isLoading) {
    return <LoadingDock />;
  }

  const isEmpty =
    getAcceptedResult.isSuccess && (!data || data.length === 0)  && search === '';

  const isError = getAcceptedResult.isError;

  if (isEmpty || isError) {
    return (
      <EmptySection
        icon={<IconBoxReceipt className="text-primary" />}
        title="You don’t have any pending payments request"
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
            type="accepted"
            data={d}
            view={status}
            key={i}
          />
        ))}
      </div>
    </div>
  );
};

export default TabAcceptedContent;
