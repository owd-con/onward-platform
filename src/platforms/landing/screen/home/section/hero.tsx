import { useState } from "react";
import type { Dayjs } from "dayjs";
import { useTranslation } from "react-i18next";

import {
  IconDot,
  IconLocation,
  IconSearch,
  IconSend,
  IconSyncAll,
  IconTracker,
  IconTruck,
} from "@/assets/icons";
import { Button, DatePicker, Divider, RadioButtons } from "@/components";
import LocationOptions from "../component/location";
import type { Location, ServiceType } from "../component/types";
import ServicesOptions from "../component/services";

const HeroSection = () => {
  const { t } = useTranslation("home");

  const [select, setSelected] = useState<string>("book");

  const [openOrigin, setOpenOrigin] = useState<boolean>(false);
  const [origin, setOrigin] = useState<Location | null>(null);
  const [openDestination, setOpenDestination] = useState<boolean>(false);
  const [destination, setDestination] = useState<Location | null>(null);

  const [service, setService] = useState<ServiceType | null>(null);

  const [singleDate, setSingleDate] = useState<Dayjs | null>(null);

  return (
    <div className="grid-background h-screen lg:h-[calc(100vh-65px)] ">
      <div className="bg-gradient-to-b from-white/20 to-primary/10 h-full ">
        <div className="space-y-5 mx-auto w-full lg:w-4xl h-full flex flex-col place-items-center place-content-center">
          <div className="bg-white px-3 py-1 rounded-full shadow">
            <div className="flex gap-2 text-transparent bg-clip-text bg-gradient-to-b from-white to-primary place-items-center">
              <IconTruck className="h-6 w-6 [--color1:theme(colors.green.200)] [--color2:theme(colors.green.600)]" />
              {t("hero.tagline")}
            </div>
          </div>
          <div className="text-3xl lg:text-5xl font-bold text-center">
            {t("hero.headline")}
          </div>
          <div className="text-base lg:text-lg font-normal w-xs lg:w-2xl mx-auto text-center text-[theme(colors.gray.500)]">
            {t("hero.subtext")}
          </div>

          <div className="px-2 lg:px-0">
            <div className="bg-white px-2 py-4 w-full border border-base-200 rounded-2xl outline-8 outline-white/30 shadow-lg ">
              <RadioButtons
                value={select}
                onChange={(v: string) => setSelected(v)}
                options={[
                  {
                    label: "Book",
                    value: "book",
                    icon: <IconSend className="h-4 w-4" />,
                    activeClass: "bg-accent text-white shadow-md border-accent",
                    inactiveClass: "text-accent border-accent/20",
                  },
                  {
                    label: "Carrier",
                    value: "carrier",
                    icon: <IconTruck className="h-4 w-4" />,
                    activeClass:
                      "bg-primary text-white shadow-md border-primary",
                    inactiveClass: "text-primary border-primary/20",
                  },
                  {
                    label: "Tracker",
                    value: "tracker",
                    icon: <IconTracker className="h-4 w-4" />,
                    activeClass: "bg-error text-white shadow-md border-error",
                    inactiveClass: "text-error border-error/20",
                  },
                ]}
              />

              <div className="relative flex lg:flex-row flex-col gap-2 place-items-center border-base-300/20 pt-4 mt-4 border-dashed border-t-2 before:h-4 before:w-2 before:bg-base-300/20 before:-top-2.5 before:-left-2 before:rounded-r-full before:absolute after:h-4 after:w-2 after:bg-base-300/20 after:-top-2.5 after:-right-2 after:rounded-l-full after:absolute">
                <div className="flex w-full flex-1 place-items-center gap-2">
                  <LocationOptions
                    placeholder="Pengambilan"
                    open={openOrigin}
                    setOpen={setOpenOrigin}
                    value={origin}
                    onChange={setOrigin}
                    suffix={<IconDot className="h-5 w-5 text-info" />}
                  />

                  <IconSyncAll className="h-4 w-4 text-base-300/50" />
                  <LocationOptions
                    placeholder="Tujuan"
                    open={openDestination}
                    setOpen={setOpenDestination}
                    value={destination}
                    onChange={setDestination}
                    suffix={<IconLocation className="h-5 w-5 text-accent" />}
                  />
                </div>
                <Divider direction="horizontal" className="m-0" />
                <div className="flex w-full flex-1 place-items-center gap-2">
                  <DatePicker
                    mode="single"
                    value={singleDate || undefined}
                    onChange={(date) => setSingleDate(date as Dayjs)}
                    placeholder="Pilih Tanggal"
                    disablePast
                    className="flex-1"
                  />
                  <Divider direction="horizontal" className="m-0" />
                  <ServicesOptions value={service} onChange={setService} />
                </div>
                <div className="flex w-full lg:w-16">
                  <Button
                    size="lg"
                    variant="primary"
                    className="shadow-lg"
                    shape="block"
                  >
                    <IconSearch className="h-6 w-6" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
