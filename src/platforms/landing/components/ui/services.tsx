import { useEffect, useState } from "react";

import { IconTruck } from "@/assets/icons";
import { Button, Dropdown, Input } from "@/components";

import { useServices } from "@/services/services/hooks";
import type { ServicesOptionsProps } from "./types";
import type {
  ShippingCategory,
  ShippingMode,
  ShippingType,
} from "@/services/types";

const ServicesOptions: React.FC<ServicesOptionsProps> = ({
  value,
  onChange,
  onClear,
}) => {
  const { getServices, getServicesResult } = useServices();
  const [data, setData] = useState<ShippingCategory[] | null>(null);
  const [open, setOpen] = useState<boolean>(false);

  useEffect(() => {
    if (getServicesResult.isSuccess) {
      setData(getServicesResult.data?.data);
    }
  }, [getServicesResult]);

  return (
    <Dropdown
      trigger={
        <Input
          placeholder="Jenis Muatan"
          className="flex-1"
          value={value?.name || ""}
          suffix={
            value ? (
              <Button
                onClick={onClear}
                variant="error"
                shape="circle"
                size="xs"
                styleType="soft"
                className="text-error hover:text-base-100"
              >
                &times;
              </Button>
            ) : (
              <IconTruck className="h-4 w-4 !text-base-300" />
            )
          }
          onChange={(e) => {
            if (e.target.value === "") {
              onClear?.();
            }
          }}
          onFocus={() => {
            getServices({});
            setOpen(true);
          }}
        />
      }
      open={open}
      className="flex-1"
      contentClassName="px-0 py-2 w-full"
    >
      {data?.map((d: ShippingCategory) =>
        d?.modes?.map((mode: ShippingMode, id: number) => (
          <div key={id} className="">
            <div className="px-2 pt-3 pb-1 uppercase font-bold text-[10px] tracking-widest">
              {mode?.name}
            </div>
            {mode?.types?.map((type: ShippingType, ix: number) => (
              <div
                key={ix}
                className="px-4 py-1 text-sm hover:bg-base-200 border-b border-base-200 cursor-pointer"
                onClick={() => {
                  onChange?.(type);
                  setOpen(false);
                }}
              >
                {type?.name}
              </div>
            ))}
          </div>
        ))
      )}
    </Dropdown>
  );
};

export default ServicesOptions;
