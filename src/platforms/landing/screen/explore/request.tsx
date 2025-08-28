import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import clsx from "clsx";

import { Button, Checkbox, Input, RadioButtons } from "@/components";
import { IconSearch } from "@/assets/icons";

import { useServicesCategory } from "@/services/services/category/hooks";
import { useServices } from "@/services/services/hooks";
import type { ServiceCategory, ServiceType } from "@/services/types";

import RemoteDropdown from "../../components/ui/remote-dropdown";
import { categoryOptions, imoClass, serviceOptions } from "./components/option";
import type { SelectOptionValue } from "./components/types";

const RequestScreen = () => {
  const { i18n } = useTranslation();
  const locale = i18n.language;

  const [params] = useSearchParams();
  const empty = params.get("emptyResult");

  const { getServicesCategory, getServicesCategoryResult } =
    useServicesCategory();

  const {
    getServicesList: getServicesListType,
    getServicesListResult: servicesTypeResult,
  } = useServices();
  const {
    getServicesList: getServicesListVariant,
    getServicesListResult: servicesVariantResult,
  } = useServices();

  const [category, setCategory] = useState<ServiceCategory | null>(null);
  const [type, setType] = useState<string>("");

  // hazardous
  const [imo_class, setIC] = useState<SelectOptionValue | null>(null);
  const [um_number, setUN] = useState<number | null>(null);

  // perishable
  const [temperature_regime, setTR] = useState<number | null>(null);
  const [humidity, setHum] = useState<number | null>(null);

  // oversized
  const [dimensions, setDims] = useState<{
    height: number;
    length: number;
    width: number;
  }>({
    height: 0,
    length: 0,
    width: 0,
  });

  const [serviceOpt, setOpt] = useState<string>("ROAD");
  const [service, setSvc] = useState<ServiceType | null>(null);
  const [container, setCont] = useState<ServiceType | null>(null);

  const [variantData, setVD] = useState<ServiceType[]>([]);
  const [byUnit, setBU] = useState<boolean>(false);

  const fetchData = (page?: number, search?: string) => {
    getServicesCategory({ page, search });
  };

  const fetchDataServices = (page?: number, search?: string) => {
    getServicesListType({
      level: "type",
      mode: serviceOpt,
      page,
      search,
    });
  };

  const fetchDataServiceDetail = (page?: number, search?: string) => {
    if (service) {
      getServicesListVariant({
        level: "variant",
        parent_id: service?.id,
        page,
        search,
      });
    }
  };

  useEffect(() => {
    fetchDataServices(1); // page 1, search kosong
  }, [serviceOpt]);

  useEffect(() => {
    fetchDataServiceDetail(1); // page 1, search kosong
  }, [service]);

  useEffect(() => {
    if (servicesVariantResult?.isSuccess) {
      setVD(servicesVariantResult?.data?.data);
    }
  }, [servicesVariantResult]);

  useEffect(() => {
    if (service && (variantData === null || variantData?.length === 0)) {
      setBU(true);
    }
  }, [variantData]);

  const handleChangeInput = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    onChange: (value: number) => void
  ) => {
    const raw = e.target.value.replace(/[^0-9.]/g, "");

    // hapus titik ekstra
    const parts = raw.split(".");
    const normalized =
      parts.length > 2 ? parts[0] + "." + parts.slice(1).join("") : raw;

    // parsing ke number hanya jika valid
    if (normalized === "" || normalized === ".") {
      // jangan panggil onChange, biarkan user ketik titik
      return;
    }

    const parsed = parseFloat(normalized);
    onChange(parsed);
  };

  return (
    <div className="min-h-screen lg:min-h-[532px] bg-base-200 py-10">
      <div className="mb-5 mx-auto w-full lg:w-5xl h-full flex flex-col place-items-center place-content-center gap-5 ">
        <div className="bg-base-100 p-6 w-full lg:w-3xl shadow-md rounded-lg ">
          {Boolean(empty) && (
            <div className="text-sm font-bold text-warning leading-7 mb-5">
              No tariff found for the selected criteria
            </div>
          )}

          <div className="text-5xl font-bold mb-2">Quick Request</div>
          <div className="text-base font-normal leading-7 mb-5">
            Create a request so that our team can provide you a tailor-made
            offer.
          </div>

          <div className="flex flex-col space-y-5">
            <div className="text-base font-bold leading-7">Cargo details</div>
            <div className="flex flex-col space-y-5">
              <RemoteDropdown<ServiceCategory>
                prefix={<IconSearch className="h-5 w-5" />}
                label="category"
                placeholder="select or search product from dropdown"
                value={category}
                onChange={setCategory}
                onClear={() => setCategory(null)}
                getLabel={(item) =>
                  (locale === "id" ? item.name_id : item.name_en) ?? ""
                }
                renderItem={(item) => (
                  <div
                    className={clsx(
                      "flex place-items-center place-content-between"
                    )}
                  >
                    {locale === "id" ? item.name_id : item.name_en}
                    <span className="text-base-content/50">
                      {item?.hs_code}
                    </span>
                  </div>
                )}
                fetchData={fetchData}
                hook={getServicesCategoryResult}
              />

              {category && (
                <RadioButtons
                  options={categoryOptions}
                  value={type}
                  onChange={setType}
                  activeClassName="!border-primary !text-primary !font-semibold"
                  itemClassName="!text-sm !rounded !font-normal"
                />
              )}

              {type === "hazardous" && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                  <RemoteDropdown<SelectOptionValue>
                    label="imo class"
                    placeholder="select or search from dropdown"
                    value={imo_class}
                    onChange={setIC}
                    onClear={() => setIC(null)}
                    getLabel={(item) =>
                      (locale === "id" ? item.label_id : item.label_en) ?? ""
                    }
                    renderItem={(item) =>
                      locale === "id" ? item.label_id : item.label_en
                    }
                    data={imoClass}
                  />

                  <Input
                    label="um number"
                    placeholder="0"
                    value={um_number ?? undefined}
                    onChange={(e) => handleChangeInput(e, setUN)}
                  />
                </div>
              )}

              {type === "perishable" && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                  <Input
                    label="temperature regime"
                    suffix="&deg;C"
                    placeholder="0"
                    value={temperature_regime ?? undefined}
                    onChange={(e) => handleChangeInput(e, setTR)}
                  />
                  <Input
                    label="humidity"
                    placeholder="0"
                    type="number"
                    value={humidity ?? undefined}
                    onChange={(e) => handleChangeInput(e, setHum)}
                  />
                </div>
              )}

              {type === "oversized" && (
                <div className="grid grid-cols-3 lg:grid-cols-3 gap-3">
                  <Input
                    label="dimensions height"
                    placeholder="0"
                    suffix="m"
                    value={dimensions.height}
                    onChange={(e) =>
                      handleChangeInput(e, (value) =>
                        setDims({
                          ...dimensions,
                          height: value,
                        })
                      )
                    }
                  />
                  <Input
                    label="dimensions length"
                    placeholder="0"
                    suffix="m"
                    value={dimensions.length}
                    onChange={(e) =>
                      handleChangeInput(e, (value) =>
                        setDims({
                          ...dimensions,
                          length: value,
                        })
                      )
                    }
                  />
                  <Input
                    label="dimensions width"
                    placeholder="0"
                    suffix="m"
                    value={dimensions.width}
                    onChange={(e) =>
                      handleChangeInput(e, (value) =>
                        setDims({
                          ...dimensions,
                          width: value,
                        })
                      )
                    }
                  />
                </div>
              )}
            </div>
            <div className="text-base font-bold leading-7">Request details</div>
            <RadioButtons
              options={serviceOptions}
              value={serviceOpt}
              onChange={(v) => {
                setOpt(v);
                setSvc(null);
                setCont(null);
                setVD([]);
              }}
              activeClassName="!border-primary !text-primary !font-semibold"
              itemClassName="!text-xs !rounded !font-normal gap-5"
            />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 mb-2">
              <RemoteDropdown<ServiceType>
                prefix={<IconSearch className="h-5 w-5" />}
                label="service"
                placeholder="select or search product from dropdown"
                value={service}
                onChange={setSvc}
                onClear={() => setSvc(null)}
                getLabel={(item) => item?.name ?? ""}
                renderItem={(item) => (
                  <div
                    className={clsx(
                      "flex place-items-center place-content-between"
                    )}
                  >
                    {item?.name}
                  </div>
                )}
                fetchData={fetchDataServices}
                hook={servicesTypeResult}
              />

              {variantData?.length > 0 && (
                <RemoteDropdown<ServiceType>
                  prefix={<IconSearch className="h-5 w-5" />}
                  label="Container Type"
                  placeholder="select or search product from dropdown"
                  value={container}
                  onChange={setCont}
                  onClear={() => setCont(null)}
                  getLabel={(item) => item?.name ?? ""}
                  renderItem={(item) => (
                    <div
                      className={clsx(
                        "flex place-items-center place-content-between"
                      )}
                    >
                      {item?.name}
                    </div>
                  )}
                  fetchData={fetchDataServiceDetail}
                  hook={servicesVariantResult}
                />
              )}

              {service &&
                (variantData?.length === 0 || variantData === null) && (
                  <Checkbox
                    size="sm"
                    label="By units"
                    labelClassName="mt-7"
                    checked={byUnit}
                    onClick={() => setBU(!byUnit)}
                  />
                )}
            </div>
            {byUnit === false && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 mb-2">
                <Input label="Phone" placeholder="Enter your phone number" />
                <Input label="Email" placeholder="Write your email" />
              </div>
            )}
          </div>
          <div className="flex gap-5 place-items-center mt-5">
            <Button className="rounded-md" variant="primary" shape="wide">
              Submit
            </Button>

            <span className="text-sm leading-5">
              By submitting a form, you agree with our Privacy Policy
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
export default RequestScreen;
