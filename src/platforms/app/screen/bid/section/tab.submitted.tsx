/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import type { RootState } from "@/services/store";
import type { OrderRequest, ServiceType } from "@/services/types";
import { useOrderBid } from "@/services/order/bid/hooks";
import { setOfferReload } from "@/services/order/offer/slice";

import EmptySection from "@/platforms/app/components/empty";
import LoadingDock from "@/platforms/app/components/loading";
import { IconBoxReceipt } from "@/shared/vector";

import CardRequest from "./card";
import RequestFilters from "@/shared/components/filter";

const TabBidContent = () => {
  const dispatch = useDispatch();

  const reloadBid = useSelector((state: RootState) => state.offer?.reload);

  const fallback = useSelector((state: RootState) => state.utils?.fallback);
  const { getSubmitted, getSubmittedResult } = useOrderBid();
  const [data, setData] = useState<OrderRequest[]>([]);

  // filters state
  const [search, setSearch] = useState("");
  const [moda, setModa] = useState<any>(null);
  const [service, setService] = useState<ServiceType | null>(null);
  const [variantData, setVD] = useState<ServiceType[]>([]);
  const [serviceType, setServiceType] = useState<ServiceType | null>(null);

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
        getSubmitted(Object.keys(payload).length ? payload : undefined);
      }, 500);
      return () => clearTimeout(handler);
    }

    getSubmitted(Object.keys(payload).length ? payload : undefined);
  }, [search, service, moda, serviceType]);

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
  }, [reloadBid]);

  const isEmpty =
    getSubmittedResult.isSuccess &&
    (!data || data.length === 0) &&
    search === "";

  const isError = getSubmittedResult.isError;

  return (
    <div className="flex-1 flex flex-col min-h-0">
      <RequestFilters
        search={search}
        setSearch={setSearch}
        moda={moda}
        setModa={setModa}
        service={service}
        setService={setService}
        serviceType={serviceType}
        setServiceType={setServiceType}
        variantData={variantData}
        setVD={setVD}
      />

      <div className="flex-1 w-full min-h-0 overflow-y-auto scrollbar-hide space-y-3">
        {isEmpty || isError ? (
          <EmptySection
            icon={<IconBoxReceipt className="text-primary" />}
            title="You don’t have any submitted bid"
            show={
              getSubmittedResult?.isSuccess && (data?.length === 0 || !data)
            }
          />
        ) : null}

        {getSubmittedResult.isLoading || getSubmittedResult.isFetching ? (
          <LoadingDock />
        ) : null}

        {data?.map((d, i) => (
          <CardRequest type="submitted" data={d} view={"active"} key={i} />
        ))}
      </div>
    </div>
  );
};

export default TabBidContent;
