import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import type { RootState } from "@/services/store";
import type { OrderRequest } from "@/services/types";
import { useOrderBid } from "@/services/order/bid/hooks";
import { setRequestReload } from "@/services/order/request/slice";

import EmptySection from "@/platforms/app/components/empty";
import LoadingDock from "@/platforms/app/components/loading";
import { IconBoxReceipt } from "@/platforms/app/components/vector";

import { IconSearch } from "@/assets/icons";
import { Button, Input } from "@/components";

import CardRequest from "./card";

const TabBidContent = () => {
  const dispatch = useDispatch();

  const reloadBid = useSelector((state: RootState) => state.request?.reload);

  const fallback = useSelector((state: RootState) => state.utils?.fallback);
  const { getPool, getPoolResult } = useOrderBid();
  const [data, setData] = useState<OrderRequest[]>([]);
  const [search, setSearch] = useState<string>("");

  useEffect(() => {
    if (getPoolResult.isLoading) return;

    // kalau search kosong → langsung fetch (ga usah debounce)
    if (search === "") {
      getPool();
      return;
    }

    // kalau ada search → pakai debounce
    const handler = setTimeout(() => {
      getPool({ search: search});
    }, 500);

    return () => clearTimeout(handler);
  }, [search]);

  useEffect(() => {
    if (getPoolResult.isSuccess) {
      setData(getPoolResult?.data?.data);
    }
  }, [getPoolResult]);

  useEffect(() => {
    if (fallback !== "") {
      getPool();
    }
  }, [fallback]);

  useEffect(() => {
    if (reloadBid) {
      getPool();

      dispatch(setRequestReload(false));
    }
  }, [reloadBid])

  if (getPoolResult.isFetching || getPoolResult.isLoading) {
    return <LoadingDock />;
  }

  if (getPoolResult.isSuccess && (!data || data?.length === 0) && search === '') {
    return (
      <EmptySection
        icon={<IconBoxReceipt className='text-primary' />}
        title='We don’t have any active request yet'
        show={getPoolResult?.isSuccess && (data?.length === 0 || !data)}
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
          <CardRequest type='pool' data={d} view={"active"} key={i} />
        ))}
      </div>
    </div>
  );
};

export default TabBidContent;
