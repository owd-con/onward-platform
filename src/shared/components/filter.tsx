/* eslint-disable @typescript-eslint/no-explicit-any */
import { IconSearch } from "@/assets/icons";
import { Button, Input, RemoteSelect } from "@/components";
import { serviceOptions } from "@/shared/components/option";
import type { ServiceType } from "@/services/types";
import { useEffect } from "react";
import { useServices } from "@/services/services/hooks";

export interface RequestFiltersProps {
  search: string;
  setSearch: (v: string) => void;
  moda: any;
  setModa: (v: any) => void;
  service: ServiceType | null;
  setService: (v: ServiceType | null) => void;
  serviceType: ServiceType | null;
  setServiceType: (v: ServiceType | null) => void;
  variantData: ServiceType[];
  setVD: (v: ServiceType[]) => void;
}

const RequestFilters = ({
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
}: RequestFiltersProps) => {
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
      parent_id: service.id,
      page,
      search,
      order_by: "name",
    });
  };

  useEffect(() => {
    fetchDataServiceDetail(1);
  }, [service]);

  useEffect(() => {
    if (servicesVariantResult?.isSuccess) {
      const newData = servicesVariantResult.data?.data ?? [];
      setVD(newData);
    }
  }, [servicesVariantResult]);

  return (
    <div className="my-3 flex gap-3">
      {/* Search */}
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

      {/* Moda */}
      <RemoteSelect
        data={serviceOptions}
        renderItem={(item) => item.label}
        getLabel={(item) => item.label}
        value={moda}
        onChange={(e) => {
          setModa(e);
          setService(null);
          setServiceType(null);
          setVD([]);
        }}
        onClear={() => {
          setModa(null);
          setService(null);
          setServiceType(null);
          setVD([]);
        }}
        placeholder="Moda"
        inputClassName="!rounded-xl"
      />

      {/* Service */}
      <RemoteSelect<ServiceType>
        placeholder="Service"
        inputClassName="!rounded-xl"
        value={service}
        onChange={(e) => {
          setService(e);
          setServiceType(null);
        }}
        onClear={() => {
          setService(null);
          setServiceType(null);
          setVD([]);
        }}
        hidden={!moda}
        fetchData={fetchDataServices}
        hook={servicesTypeResult}
        getLabel={(item) => item?.name ?? ""}
        renderItem={(item) => (
          <div className="flex place-items-center place-content-between">
            {item?.name}
          </div>
        )}
      />

      {/* Variant */}
      <RemoteSelect<ServiceType>
        placeholder="Type"
        inputClassName="!rounded-xl"
        hidden={!service || variantData.length === 0}
        value={serviceType}
        onChange={setServiceType}
        onClear={() => setServiceType(null)}
        fetchData={fetchDataServiceDetail}
        hook={servicesVariantResult}
        getLabel={(item) => item?.name ?? ""}
        renderItem={(item) => (
          <div className="flex place-items-center place-content-between">
            {item?.name}
          </div>
        )}
      />
    </div>
  );
};

export default RequestFilters;
