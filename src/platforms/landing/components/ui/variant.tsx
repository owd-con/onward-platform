import React, { useState } from "react";
import { IconBox } from "@/assets/icons";
import { Button, Dropdown, Input } from "@/components";
import type { VariantOptionsProps } from "./types";
import type { ShippingVariant } from "@/services/types";

const VariantOptions: React.FC<VariantOptionsProps> = ({
  data,
  value,
  onChange,
  onClear,
}) => {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <Dropdown
      trigger={
        <Input
          placeholder="Jenis"
          className="flex-1"
          value={value?.variant || ""}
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
              <IconBox className="h-4 w-4 !text-base-300" />
            )
          }
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            if (e.target.value === "") {
              onClear?.();
            }
          }}
        />
      }
      open={open}
      className="flex-1 "
      contentClassName="px-0 w-full"
    >
      <div className="max-h-80 overflow-auto">
        {data?.map((d: ShippingVariant, i: number) => (
          <div
            key={i}
            className="px-2 py-1 border-b border-base-200 hover:bg-base-200 cursor-pointer"
            onClick={() => {
              onChange?.(d);
              setOpen(false);
            }}
          >
            {d?.variant}
          </div>
        ))}
      </div>
    </Dropdown>
  );
};

export default VariantOptions;
