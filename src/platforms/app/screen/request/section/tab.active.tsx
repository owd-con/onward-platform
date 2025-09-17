import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/services/store";

import { IconSearch } from "@/assets/icons";
import { Button, Input } from "@/components";

import EmptySection from "@/platforms/app/components/empty";
import LoadingDock from "@/platforms/app/components/loading";
import { IconBoxReceipt } from "@/platforms/app/components/vector";

import type { OrderRequest } from "@/services/types";
import { useOrderBid } from "@/services/order/bid/hooks";
import { setOfferReload } from "@/services/order/offer/slice";

import CardRequest from "./card";

const TabActiveContent = ({  }: { status?: string }) => {
  const dispatch = useDispatch();

  const reloadOffer = useSelector((state: RootState) => state.offer?.reload);
  const fallback = useSelector((state: RootState) => state.utils?.fallback);

  const { getActive, getActiveResult } = useOrderBid();

  const [search, setSearch] = useState<string>("");
  const [data, setData] = useState<OrderRequest[]>([]);

  useEffect(() => {
    if (getActiveResult.isLoading) return;

    // kalau search kosong → langsung fetch (ga usah debounce)
    if (search === "") {
      getActive({});
      return;
    }

    // kalau ada search → pakai debounce
    const handler = setTimeout(() => {
      getActive({ search: search });
    }, 500);

    return () => clearTimeout(handler);
  }, [search]);

  useEffect(() => {
    if (getActiveResult.isSuccess) {
      setData(getActiveResult?.data?.data);
    }
  }, [getActiveResult]);

  useEffect(() => {
    if (fallback !== "") {
      getActive();
    }
  }, [fallback]);

  useEffect(() => {
    if (reloadOffer) {
      getActive();

      dispatch(setOfferReload(false));
    }
  }, [reloadOffer]);

  if (getActiveResult.isFetching || getActiveResult.isLoading) {
    return <LoadingDock />;
  }

  const isEmpty =
    getActiveResult.isSuccess && (!data || data.length === 0)  && search === '';

  const isError = getActiveResult.isError;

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
            type="active"
            data={d}
            view={status}
            key={i}
          />
        ))}
      </div>
    </div>
  );
};

export default TabActiveContent;
