import type { OrderRequest } from "@/services/types";
import { useEffect, useState } from "react";

import EmptySection from "@/platforms/app/components/empty";
import LoadingDock from "@/platforms/app/components/loading";
import { IconBoxReceipt } from "@/platforms/app/components/vector";
import type { RootState } from "@/services/store";

import { IconSearch } from "@/assets/icons";
import { Button, Input } from "@/components";

import { useOrderBid } from "@/services/order/bid/hooks";
import { useSelector } from "react-redux";
import CardRequest from "./card";

const TabBidContent = () => {
  const fallback = useSelector((state: RootState) => state.utils?.fallback);
  const { getWinning, getWinningResult } = useOrderBid();
  const [data, setData] = useState<OrderRequest[]>([]);
  const [search, setSearch] = useState<string>("");

  useEffect(() => {
    if (getWinningResult.isLoading) return;

    // kalau search kosong → langsung fetch (ga usah debounce)
    if (search === "") {
      getWinning();
      return;
    }

    // kalau ada search → pakai debounce
    const handler = setTimeout(() => {
      getWinning({ search: search });
    }, 500);

    return () => clearTimeout(handler);
  }, [search]);

  useEffect(() => {
    if (getWinningResult.isSuccess) {
      setData(getWinningResult?.data?.data);
    }
  }, [getWinningResult]);

  useEffect(() => {
    if (fallback !== "") {
      getWinning();
    }
  }, [fallback]);

  if (getWinningResult.isFetching || getWinningResult.isLoading) {
    return <LoadingDock />;
  }

  if (getWinningResult.isSuccess && (!data || data?.length === 0) && search === '') {
    return (
      <EmptySection
        icon={<IconBoxReceipt className='text-primary' />}
        title='You don’t have any winning bid'
        show={getWinningResult?.isSuccess && (data?.length === 0 || !data)}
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
          <CardRequest
            type='winning'
            data={d}
            view={"active"}
            key={i}
            reload={() => getWinning({ search })}
          />
        ))}
      </div>
    </div>
  );
};

export default TabBidContent;
