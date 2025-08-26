import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import {
  IconDot,
  IconLocation,
  IconSearch,
  IconSend,
  IconSyncAll,
  IconTracker,
  IconTruck,
} from "@/assets/icons";
import { Button, Divider, RadioButtons } from "@/components";
import { makeUrl } from "@/utils/url";

import LocationOptions from "../../../components/ui/location";
import ServicesOptions from "../../../components/ui/services";
import VariantOptions from "../../../components/ui/variant";
import GridFX from "../component/gridFx";

import type {
  Area,
  ShippingType,
  ShippingVariant,
} from "@/platforms/landing/types";

const HeroSection = () => {
  const { t } = useTranslation("home");
  const navigation = useNavigate();

  const [select, setSelected] = useState<string>("book");

  const [openOrigin, setOpenOrigin] = useState<boolean>(false);
  const [origin, setOrigin] = useState<Area | null>(null);
  const [openDestination, setOpenDestination] = useState<boolean>(false);
  const [destination, setDestination] = useState<Area | null>(null);

  const [service, setService] = useState<ShippingType | null>(null);
  const [variant, setVariant] = useState<ShippingVariant | null>(null);

  return (
    <GridFX
      className='grid-background'
      spacing={55} // grid alignment (same as your CSS grid)
      dotSize={10} // dot diameter in px
      density={10} // how many active dots at once
      verticalProbability={0.5} // 0.5 = half vertical, half horizontal
      minSpeed={50} // dot speed in px/sec
      maxSpeed={500}
    >
      <div className='h-screen lg:h-[calc(100vh-65px)] '>
        <div className='bg-gradient-to-b from-base-100/20 to-primary/10 h-full '>
          <div className='z-50 relative space-y-5 mx-auto w-full lg:w-4xl h-full flex flex-col place-items-center place-content-center'>
            <div className='bg-base-100 px-3 py-1 rounded-full shadow'>
              <div className='flex gap-2 text-transparent bg-clip-text bg-gradient-to-b from-base-100 to-primary place-items-center'>
                <IconTruck className='h-6 w-6 [--color1:theme(colors.green.200)] [--color2:theme(colors.green.600)]' />
                {t("hero.tagline")}
              </div>
            </div>
            <div className='text-3xl lg:text-5xl font-bold text-center'>
              {t("hero.headline")}
            </div>
            <div className='text-base lg:text-lg font-normal w-xs lg:w-2xl mx-auto text-center text-[theme(colors.gray.500)]'>
              {t("hero.subtext")}
            </div>

            <div className='px-2 lg:px-0 mt-10'>
              <div className='bg-base-100 px-2 py-4 w-full border border-base-300 rounded-2xl outline-8 outline-base-300/50 shadow-lg '>
                <div className='px-4 py-2 pb-0'>
                  <RadioButtons
                    value={select}
                    onChange={(v: string) => setSelected(v)}
                    options={[
                      {
                        label: "Book",
                        value: "book",
                        icon: <IconSend className='h-4 w-4' />,
                        activeClass:
                          "bg-accent text-base-100 shadow-md border-accent w-40 flex place-items-center justify-center",
                        inactiveClass:
                          "text-accent border-accent/20 w-40 flex place-items-center justify-center",
                      },
                      {
                        label: "Tracker",
                        value: "tracker",
                        icon: <IconTracker className='h-4 w-4' />,
                        activeClass:
                          "bg-error text-base-100 shadow-md border-error w-40 flex place-items-center justify-center",
                        inactiveClass:
                          "text-error border-error/20 w-40 flex place-items-center justify-center",
                      },
                    ]}
                  />
                </div>
                <div className='relative flex px-4 lg:flex-row flex-col gap-2 place-items-center border-base-content/10 py-2 pt-3 mt-4 border-dashed border-t-2 before:h-4 before:w-2 before:bg-base-content/10 before:-top-2.5 before:-left-2 before:rounded-r-full before:absolute after:h-4 after:w-2 after:bg-base-content/10 after:-top-2.5 after:-right-2 after:rounded-l-full after:absolute'>
                  <div className='flex w-full flex-1 place-items-center gap-2'>
                    <LocationOptions
                      placeholder='Pengambilan'
                      open={openOrigin}
                      setOpen={setOpenOrigin}
                      value={origin}
                      onChange={setOrigin}
                      suffix={<IconDot className='h-5 w-5 text-info' />}
                    />

                    <IconSyncAll className='h-4 w-4 text-base-300/50' />
                    <LocationOptions
                      placeholder='Tujuan'
                      open={openDestination}
                      setOpen={setOpenDestination}
                      value={destination}
                      onChange={setDestination}
                      suffix={<IconLocation className='h-5 w-5 text-accent' />}
                    />
                  </div>
                  <Divider direction='horizontal' className='m-0' />
                  <div className='flex w-full flex-1 place-items-center gap-2'>
                    <ServicesOptions
                      value={service}
                      onChange={(v) => {
                        setService(v);
                        setVariant(null);
                      }}
                    />
                    {service?.variants && service.variants.length > 0 && (
                      <>
                        <Divider direction='horizontal' className='m-0' />
                        <VariantOptions
                          data={service?.variants}
                          value={variant}
                          onChange={setVariant}
                        />
                      </>
                    )}
                  </div>
                  <div className='flex w-full lg:w-16'>
                    <Button
                      size='lg'
                      variant='primary'
                      className='shadow-lg'
                      shape='block'
                      onClick={() => {
                        navigation(
                          makeUrl("/explore", {
                            origin_id: origin?.id ?? null,
                            destination_id: destination?.id ?? null,
                            service_id: service?.id ?? null,
                            variant_id: variant?.id ?? null,
                          }),
                          {
                            state: {
                              origin,
                              destination,
                              service,
                              variant,
                            },
                          }
                        );
                      }}
                    >
                      <IconSearch className='h-6 w-6' />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </GridFX>
  );
};

export default HeroSection;
