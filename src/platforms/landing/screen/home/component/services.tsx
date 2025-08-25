import { useServices } from "@/services/services/hooks";
import type { Service, ServicesOptionsProps } from "./types";
import { Dropdown, Input } from "@/components";
import { IconTruck } from "@/assets/icons";
import { useEffect, useState } from "react";

const ServicesOptions: React.FC<ServicesOptionsProps> = ({
  value,
  onChange,
}) => {
  const { getServices, getServicesResult } = useServices();
  const [data, setData] = useState<Service[] | null>(null);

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
          value={value?.name}
          suffix={<IconTruck className="h-4 w-4 !text-base-300" />}
          onFocus={() => getServices({})}
        />
      }
      open={true}
      className="flex-1"
      contentClassName="px-0"
    >
      {data?.map((d: Service, i: number) => (
        <div
          key={i}
          className="px-2 py-1 border-b border-base-200 hover:bg-base-200 cursor-pointer"
          onClick={() => {
            onChange(d);
          }}
        >
          <div className="text-xs font-semibold tracking-wide">{d?.name}</div>
        </div>
      ))}
    </Dropdown>
  );
};

export default ServicesOptions;
