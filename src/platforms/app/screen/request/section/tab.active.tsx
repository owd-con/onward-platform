/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

import EmptySection from "@/platforms/app/components/empty";
import LoadingDock from "@/platforms/app/components/loading";
import { IconBoxReceipt } from "@/shared/vector";

import type { OrderRequest } from "@/services/types";
import { useOrderBid } from "@/services/order/bid/hooks";
import type { RootState } from "@/services/store";

import CardRequest from "./card";

import RequestFilters from "../components/filters/filter";
import { useRequestFilters } from "../components/filters/useRequestFilter";

const TabActiveContent = () => {
  const fallback = useSelector((state: RootState) => state.utils?.fallback);
  const filters = useRequestFilters();
  const { search, moda, service, serviceType } = filters;

  const [data, setData] = useState<OrderRequest[]>([]);
  const { getActive, getActiveResult } = useOrderBid();

  const buildPayload = () => {
    const payload: Record<string, any> = {};

    if (search?.trim()) {
      payload.search = search.trim();
    }
    if (moda?.value) {
      payload.moda = moda.value;
    }
    if (serviceType?.id ?? service?.id) {
      payload.service_id = serviceType?.id ?? service?.id;
    }

    return payload;
  };

  useEffect(() => {
    const payload = buildPayload();

    if (payload.search) {
      const handler = setTimeout(() => {
        getActive(Object.keys(payload).length ? payload : undefined);
      }, 500);
      return () => clearTimeout(handler);
    }

    getActive(Object.keys(payload).length ? payload : undefined);
  }, [search, service, moda, serviceType]);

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

  const isEmpty = getActiveResult.isSuccess && (!data || data.length === 0);

  const isError = getActiveResult.isError;

  return (
    <div className="flex-1 flex flex-col min-h-0">
      <RequestFilters filters={filters} />

      <div className="w-full min-h-0 h-full overflow-y-auto scrollbar-hide space-y-3">
        {isEmpty || isError ? (
          <EmptySection
            icon={<IconBoxReceipt className="text-primary" />}
            title="You don’t have any active request"
          />
        ) : null}

        {getActiveResult.isLoading || getActiveResult.isFetching ? (
          <LoadingDock />
        ) : null}
        {data?.map((d, i) => (
          <CardRequest type="active" data={d} key={i} />
        ))}
      </div>
    </div>
  );
};

export default TabActiveContent;
