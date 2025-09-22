/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";

import EmptySection from "@/platforms/app/components/empty";
import LoadingDock from "@/platforms/app/components/loading";
import { IconBoxReceipt } from "@/shared/vector";

import type { OrderRequest } from "@/services/types";
import { useOrderBid } from "@/services/order/bid/hooks";

import CardRequest from "./card";
import RequestFilters from "../components/filters/filter";
import { useRequestFilters } from "../components/filters/useRequestFilter";

const TabCompleteContent = ({ status }: { status?: string }) => {
  const filters = useRequestFilters();
  const { search, moda, service, serviceType } = filters;

  const { getCompleted, getCompletedResult } = useOrderBid();
  const [data, setData] = useState<OrderRequest[]>([]);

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
        getCompleted(Object.keys(payload).length ? payload : undefined);
      }, 500);
      return () => clearTimeout(handler);
    }

    getCompleted(Object.keys(payload).length ? payload : undefined);
  }, [search, service, moda, serviceType]);

  useEffect(() => {
    if (getCompletedResult.isSuccess) {
      setData(getCompletedResult?.data?.data);
    }
  }, [getCompletedResult]);

  const isEmpty =
    getCompletedResult.isSuccess &&
    (!data || data.length === 0) &&
    search === "";

  const isError = getCompletedResult.isError;

  if (isEmpty || isError) {
    return (
      <EmptySection
        icon={<IconBoxReceipt className="text-primary" />}
        title="You don’t have any completed request"
      />
    );
  }

  return (
    <div className="flex-1 flex flex-col min-h-0">
      <RequestFilters filters={filters} />

      <div className="w-full min-h-0 h-full overflow-y-auto scrollbar-hide space-y-3">
        {isEmpty || isError ? (
          <EmptySection
            icon={<IconBoxReceipt className="text-primary" />}
            title="You don’t have any completed request"
          />
        ) : null}

        {getCompletedResult.isLoading || getCompletedResult.isFetching ? (
          <LoadingDock />
        ) : null}

        {data?.map((d, i) => (
          <CardRequest type="completed" data={d} view={status} key={i} />
        ))}
      </div>
    </div>
  );
};

export default TabCompleteContent;
