/* eslint-disable @typescript-eslint/no-explicit-any */
import { Button, Input, RadioButtons } from "@/components";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useServicesCategory } from "@/services/services/category/hooks";
import type { ServiceCategory } from "@/services/types";
import RemoteDropdown from "../../components/ui/remote-dropdown";
import clsx from "clsx";
import { IconSearch } from "@/assets/icons";
import { useTranslation } from "react-i18next";

const RequestScreen = () => {
  const { i18n } = useTranslation();
  const locale = i18n.language;

  const [params] = useSearchParams();
  const empty = params.get("emptyResult");

  const { getServicesCategory, getServicesCategoryResult } =
    useServicesCategory();

  const [category, setCategory] = useState<ServiceCategory | null>(null);
  const [type, setType] = useState<string>("");

  // hazardous
  const [imo_class, setIC] = useState<string>("");
  const [um_number, setUN] = useState<number | null>(null);

  // hazardous
  // const [temperature_regime, setTR] = useState<string>("");

  const options = [
    { label: "Hazardous Cargo", value: "hazardous" },
    { label: "Perishable Cargo", value: "perishable" },
    { label: "Oversized Cargo", value: "oversized" },
    { label: "Liquid Cargo", value: "liquid" },
  ];

  const fetchData = (page: number, search?: string) => {
    getServicesCategory({ page, search });
  };

  function mapLazyQueryResult<T>(result: any) {
    return {
      data: result.data as
        | {
            data: T[];
            meta: { page: number; total_pages: number; has_next: boolean };
          }
        | undefined,
      isLoading: result.isLoading,
      isSuccess: result.isSuccess,
      isError: result.isError,
    };
  }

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
            <div>Cargo details</div>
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
                hook={mapLazyQueryResult(getServicesCategoryResult)}
              />

              {category && (
                <RadioButtons
                  options={options}
                  value={type}
                  onChange={setType}
                  activeClassName="!border-primary !text-primary !font-semibold"
                  itemClassName="!text-sm !rounded !font-normal"
                />
              )}

              {type === "hazardous" && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                  <Input
                    label="imo class"
                    placeholder=""
                    value={imo_class}
                    onChange={(e) => setIC(e.target.value)}
                  />
                  <Input
                    label="um number"
                    placeholder="0"
                    type="number"
                    value={um_number ?? undefined}
                    onChange={(e) =>
                      setUN((e.target as HTMLInputElement).valueAsNumber)
                    }
                  />
                </div>
              )}

              {type === "perishable" && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                  <Input
                    label="temperature_regime"
                    suffix="temperature_controller"
                    placeholder="0"
                    type="number"
                    value={um_number ?? undefined}
                    onChange={(e) =>
                      setUN((e.target as HTMLInputElement).valueAsNumber)
                    }
                  />
                  <Input label="humidity" placeholder="Select category" />
                </div>
              )}

              {type === "oversized" && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                  <Input
                    label="dimensions_height"
                    placeholder="Select category"
                  />
                  <Input
                    label="dimensions_length"
                    placeholder="Select category"
                  />
                  <Input
                    label="dimensions_width"
                    placeholder="Select category"
                  />
                  <Input label="unit_dimension" placeholder="(cm or m)" />
                </div>
              )}
            </div>
            <div>Request details</div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 mb-2">
              <Input label="service_id" placeholder="Write your name" />
              <Input label="Company" placeholder="Write your company name" />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 mb-2">
              <Input label="Phone" placeholder="Enter your phone number" />
              <Input label="Email" placeholder="Write your email" />
            </div>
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
