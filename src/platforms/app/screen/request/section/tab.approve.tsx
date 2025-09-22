/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "@/services/store";

import EmptySection from "@/platforms/app/components/empty";
import LoadingDock from "@/platforms/app/components/loading";
import { IconBoxReceipt } from "@/shared/vector";

import type { OrderRequest } from "@/services/types";
import { useOrderBid } from "@/services/order/bid/hooks";

import CardRequest from "./card";
import { useRequestFilters } from "../components/filters/useRequestFilter";
import RequestFilters from "../components/filters/filter";

const TabApproveContent = ({ status }: { status?: string }) => {
  const fallback = useSelector((state: RootState) => state.utils?.fallback);

  const { getApprove, getApproveResult } = useOrderBid();
  const filters = useRequestFilters();
  const { search, moda, service, serviceType } = filters;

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
        getApprove(Object.keys(payload).length ? payload : undefined);
      }, 500);
      return () => clearTimeout(handler);
    }

    getApprove(Object.keys(payload).length ? payload : undefined);
  }, [search, service, moda, serviceType]);

  useEffect(() => {
    if (getApproveResult.isSuccess) {
      setData(getApproveResult?.data?.data);
    }
  }, [getApproveResult]);

  useEffect(() => {
    if (fallback !== "") {
      getApprove();
    }
  }, [fallback]);

  const isEmpty =
    getApproveResult.isSuccess && (!data || data.length === 0) && search === "";

  const isError = getApproveResult.isError;

  return (
    <div className="flex-1 flex flex-col min-h-0">
      <RequestFilters filters={filters} />

      <div className="w-full min-h-0 h-full overflow-y-auto scrollbar-hide space-y-3">
        {isEmpty || isError ? (
          <EmptySection
            icon={<IconBoxReceipt className="text-primary" />}
            title="You don’t have any approve request"
          />
        ) : null}

        {getApproveResult.isLoading || getApproveResult.isFetching ? (
          <LoadingDock />
        ) : null}

        {data?.map((d, i) => (
          <CardRequest type="approve" data={d} view={status} key={i} />
        ))}
      </div>
    </div>
  );
};

export default TabApproveContent;
