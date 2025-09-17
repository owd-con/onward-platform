import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import type { RootState } from "@/services/store";
import type { OrderRequest } from "@/services/types";
import { useOrderBid } from "@/services/order/bid/hooks";
import { setOfferReload } from "@/services/order/offer/slice";

import EmptySection from "@/platforms/app/components/empty";
import LoadingDock from "@/platforms/app/components/loading";
import { IconBoxReceipt } from "@/platforms/app/components/vector";

import { IconSearch } from "@/assets/icons";
import { Button, Input } from "@/components";

import CardRequest from "./card";

const TabBidContent = () => {
  const dispatch = useDispatch();

  const reloadBid = useSelector((state: RootState) => state.offer?.reload);

  const fallback = useSelector((state: RootState) => state.utils?.fallback);
  const { getSubmitted, getSubmittedResult } = useOrderBid();
  const [data, setData] = useState<OrderRequest[]>([]);
  const [search, setSearch] = useState<string>("");

  useEffect(() => {
    if (getSubmittedResult.isLoading) return;

    // kalau search kosong → langsung fetch (ga usah debounce)
    if (search === "") {
      getSubmitted();
      return;
    }

    // kalau ada search → pakai debounce
    const handler = setTimeout(() => {
      getSubmitted({ search: search });
    }, 500);

    return () => clearTimeout(handler);
  }, [search]);

  useEffect(() => {
    if (getSubmittedResult.isSuccess) {
      setData(getSubmittedResult?.data?.data);
    }
  }, [getSubmittedResult]);

  useEffect(() => {
    if (fallback !== "") {
      getSubmitted();
    }
  }, [fallback]);

  useEffect(() => {
    if (reloadBid) {
      getSubmitted();

      dispatch(setOfferReload(false));
    }
  }, [reloadBid])

  if (getSubmittedResult.isFetching || getSubmittedResult.isLoading) {
    return <LoadingDock />;
  }

  if (getSubmittedResult.isSuccess && (!data || data?.length === 0) && search === '') {
    return (
      <EmptySection
        icon={<IconBoxReceipt className='text-primary' />}
        title='You don’t have any submitted bid'
        show={getSubmittedResult?.isSuccess && (data?.length === 0 || !data)}
      />
    );
  }

  return (
    <div className='flex-1 flex flex-col min-h-0'>
      <div className='my-3'>
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder='Cari'
          className='!rounded-xl'
          prefix={<IconSearch className='h-5 w-5' />}
          suffix={
            search && (
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  setSearch("");
                }}
                variant='error'
                shape='circle'
                size='xs'
                styleType='soft'
                className='text-error hover:text-base-100 !p-0'
              >
                &times;
              </Button>
            )
          }
        />
      </div>

      <div className='flex-1 w-full min-h-0 overflow-y-auto scrollbar-hide space-y-3'>
        {data?.map((d, i) => (
          <CardRequest type='submitted' data={d} view={"active"} key={i} />
        ))}
      </div>
    </div>
  );
};

export default TabBidContent;
