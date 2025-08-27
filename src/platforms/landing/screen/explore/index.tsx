import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
  IconChevronRight,
  IconDot,
  IconLocation,
  IconSearch,
  IconSyncAll,
  IconTelegramAlt,
} from "@/assets/icons";

import { Button, Checkbox, Divider, Dropdown } from "@/components";
import { usePricing } from "@/services/pricing/hooks";
import { useServices } from "@/services/services/hooks";
import type {
  Area,
  Pricing,
  ShippingCategory,
  ShippingMode,
  ShippingType,
  ShippingVariant,
} from "@/services/types";

import VariantOptions from "../../components/ui/variant";
import { AreaOptions } from "../../components/ui/area";
import ResultCard from "./section/result";

const ExploreScreen = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [origin, setOrigin] = useState<Area | null>(null);
  const [destination, setDestination] = useState<Area | null>(null);

  const [service, setService] = useState<ShippingType | null>(null);
  const [variant, setVariant] = useState<ShippingVariant | null>(null);
  const [data, setData] = useState<ShippingCategory[] | null>(null);

  const [selected, setSelected] = useState<string>("recommended");

  const { getPricing, getPricingResult } = usePricing();
  const { getServices, getServicesResult } = useServices();

  const handleGetPricing = () => {
    const params = {
      origin_id: origin?.id,
      destination_id: destination?.id,
      service_id: service?.id,
      variant_id: variant?.id,
    };

    getPricing(params);
  };

  const reset = () => {
    setService(null);
    setVariant(null);
  };

  useEffect(() => {
    getServices({});
  }, []);

  useEffect(() => {
    if (getServicesResult.isSuccess) {
      setData(getServicesResult.data?.data);
    }
  }, [getServicesResult]);

  useEffect(() => {
    const state = location.state;

    setOrigin(state?.origin);
    setDestination(state?.destination);
  }, [location]);

  useEffect(() => {
    if (origin?.id && destination?.id) {
      handleGetPricing();
    }
  }, [origin, destination, service, variant]);

  return (
    <div className="min-h-screen lg:min-h-[532px] bg-base-200 py-10">
      <div className="mb-5 mx-auto w-full lg:w-5xl h-full flex flex-col place-items-center place-content-center gap-5">
        <div className="w-full flex lg:flex-row flex-col gap-2 place-items-center bg-base-100 p-4 rounded-sm shadow-md">
          <div className="flex w-full flex-1 place-items-center gap-2">
            <AreaOptions
              placeholder="Pengambilan"
              value={origin}
              onChange={setOrigin}
              prefix={<IconDot className="h-5 w-5 text-info" />}
            />
            <IconSyncAll className="h-4 w-4 text-base-300/50" />
            <AreaOptions
              placeholder="Tujuan"
              value={destination}
              onChange={setDestination}
              prefix={<IconLocation className="h-5 w-5 text-accent" />}
            />
          </div>
          {/* <Divider direction="horizontal" className="m-0" />
          <div className="flex w-full flex-1 place-items-center gap-2">
            <ServicesOptions
              value={service}
              onChange={(v) => {
                setService(v);
                setVariant(null);
              }}
              onClear={() => {
                setService(null);
                setVariant(null);
              }}
            />
            {service?.variants && service.variants.length > 0 && (
              <>
                <Divider direction="horizontal" className="m-0" />
                <VariantOptions
                  data={service?.variants}
                  value={variant}
                  onChange={setVariant}
                  onClear={() => {
                    setVariant(null);
                  }}
                />
              </>
            )}
          </div> */}
          <div className="flex w-full lg:w-16">
            <Button
              size="lg"
              variant="primary"
              className="shadow-lg"
              shape="block"
              onClick={() => handleGetPricing()}
            >
              <IconSearch className="h-6 w-6" />
            </Button>
          </div>
        </div>
        <div className="flex w-full gap-5">
          <aside className="bg-base-100 w-full max-w-1/4 p-4 rounded-sm shadow-md h-fit">
            <div className="flex place-items-center place-content-between mb-3 border-b border-base-300 pb-3">
              <div className="font-bold text-sm leading-5">Filter</div>
              <Button size="xs" styleType="ghost" onClick={reset}>
                Clear
              </Button>
            </div>

            <div className="gap-2 flex flex-col">
              <div className="font-bold text-sm leading-5">
                Included services
              </div>
              {data?.map((d: ShippingCategory) =>
                d?.modes?.map((mode: ShippingMode, id: number) => (
                  <div key={id} className="mb-3">
                    <div className="text-xs font-bold tracking-wider leading-5">
                      {mode?.name}
                    </div>
                    <div className="flex flex-col gap-2 ms-2">
                      {mode?.types?.map((type: ShippingType, ix: number) => {
                        const isChecked = service?.id === type.id;
                        return (
                          <Checkbox
                            key={ix}
                            label={type.name}
                            value={type.id}
                            size="sm"
                            variant="primary"
                            labelPosition="right"
                            labelClassName="text-sm leading-5"
                            onChange={() => {
                              if (isChecked) {
                                setService(null);
                              } else {
                                setService(type);
                              }
                            }}
                            checked={isChecked}
                          />
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            {service?.variants && service.variants.length > 0 && (
              <>
                <Divider />
                <div className="font-bold text-sm leading-5 mb-2">Variants</div>
                <VariantOptions
                  data={service?.variants}
                  value={variant}
                  onChange={setVariant}
                  onClear={() => {
                    setVariant(null);
                  }}
                />
              </>
            )}
          </aside>
          <main className="w-full flex gap-2 flex-col">
            <div className="bg-base-100 w-full p-2 rounded-sm shadow-md flex place-items-center place-content-end gap-2 pe-4">
              <div className="text-sm font-bold text-base-content">Sort by</div>
              <Dropdown
                value={selected}
                onChange={setSelected}
                position="end"
                trigger={
                  <div className="text-sm font-normal text-base-content capitalize">
                    {selected}
                  </div>
                }
              >
                {({ select, selected }) => (
                  <>
                    <Dropdown.Item
                      value="recommended"
                      selected={selected}
                      onSelect={select}
                    >
                      Recommended
                    </Dropdown.Item>
                    <Dropdown.Item
                      value="fastest"
                      selected={selected}
                      onSelect={select}
                    >
                      Fastest
                    </Dropdown.Item>
                    <Dropdown.Item
                      value="cheapest"
                      selected={selected}
                      onSelect={select}
                    >
                      Cheapest
                    </Dropdown.Item>
                  </>
                )}
              </Dropdown>
            </div>
            <div className="w-full flex gap-3 flex-col">
              {getPricingResult?.data?.data?.map((data: Pricing, i: number) => (
                <ResultCard data={data} key={i} />
              ))}

              <div className="bg-primary/5 flex place-items-center rounded shadow-md p-4 place-content-between">
                <div className="flex place-items-center gap-3">
                  <div>
                    <IconTelegramAlt className="text-primary" />
                  </div>
                  <div>
                    <div className="text-lg text-primary leading-7 font-semibold">
                      Need more options ?
                    </div>
                    <div className="text-xs leading-3">
                      Fill up the short form so that our team can contact you
                      and provide an individual offer.
                    </div>
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="primary"
                  styleType="outline"
                  onClick={() => navigate("/explore/request")}
                >
                  Quick request <IconChevronRight />
                </Button>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};
export default ExploreScreen;
