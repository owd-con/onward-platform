import { IconSearch } from "@/assets/icons";
import { Button, Input, RemoteSelect } from "@/components";
import { serviceOptions } from "@/shared/components/option";
import type { ServiceType } from "@/services/types";
import type { RequestFiltersHook } from "./useRequestFilter";

interface Props {
  filters: RequestFiltersHook;
}

const RequestFilters = ({ filters }: Props) => {
  const {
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
  } = filters;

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
          setVD([]);
        }}
        onClear={() => {
          setService(null);
          setServiceType(null);
          setVD([]);
        }}
        hidden={!moda}
        fetchData={fetchDataServices}
        getLabel={(item) => item?.name ?? ""}
        renderItem={(item) => (
          <div className="flex place-items-center place-content-between">
            {item?.name}
          </div>
        )}
        hook={servicesTypeResult}
      />

      {/* Variant */}
      <RemoteSelect<ServiceType>
        placeholder="Type"
        inputClassName="!rounded-xl"
        hidden={!variantData || variantData?.length === 0}
        value={serviceType}
        onChange={setServiceType}
        onClear={() => setServiceType(null)}
        fetchData={fetchDataServiceDetail}
        hook={servicesVariantResult}
        renderItem={(item) => (
          <div className="flex place-items-center place-content-between">
            {item?.name}
          </div>
        )}
        getLabel={(item) => item?.name ?? ""}
      />
    </div>
  );
};

export default RequestFilters;
