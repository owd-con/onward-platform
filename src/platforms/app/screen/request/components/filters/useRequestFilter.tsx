/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import type { ServiceType } from "@/services/types";
import { useServices } from "@/services/services/hooks";

export const useRequestFilters = () => {
  const [search, setSearch] = useState<string>("");
  const [moda, setModa] = useState<any>(null);
  const [service, setService] = useState<ServiceType | null>(null);
  const [variantData, setVD] = useState<ServiceType[]>([]);
  const [serviceType, setServiceType] = useState<ServiceType | null>(null);

  const {
    getServicesList: getServicesListType,
    getServicesListResult: servicesTypeResult,
  } = useServices();

  const {
    getServicesList: getServicesListVariant,
    getServicesListResult: servicesVariantResult,
  } = useServices();

  const fetchDataServices = (page?: number, search?: string) => {
    if (!moda) return;
    getServicesListType({
      level: "type",
      mode: moda?.value,
      page,
      search,
      order_by: "name",
    });
  };

  const fetchDataServiceDetail = (page?: number, search?: string) => {
    if (!service) return;
    getServicesListVariant({
      level: "variant",
      parent_id: service?.id,
      page,
      search,
      order_by: "name",
    });
  };

  useEffect(() => {
    fetchDataServiceDetail();
  }, [service]);

  useEffect(() => {
    if (servicesVariantResult?.isSuccess) {
      setVD(servicesVariantResult?.data?.data);
    }
  }, [servicesVariantResult]);

  return {
    search,
    setSearch,
    moda,
    setModa,
    service,
    setService,
    serviceType,
    setServiceType,
    variantData,
    setVD,
    fetchDataServices,
    fetchDataServiceDetail,
    servicesTypeResult,
    servicesVariantResult,
  };
};

export type RequestFiltersHook = ReturnType<typeof useRequestFilters>;
