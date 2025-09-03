import { Button, Dropdown, Input } from "@/components";
import { useState, type FC, type ReactNode } from "react";

interface SelectDropdownProps {
  label?: string;
  placeholder?: string;
  error?: string;
  hint?: string;
  prefix?: ReactNode;
  suffix?: ReactNode;
  data?: SelectItem[];
  value?: SelectItem | null;
  onChange?: (v: SelectItem) => void;
  onClear?: () => void;
  hidden?: boolean;
}

export type SelectItem = {
  label: string;
  value: string | boolean;
};

const SelectDropdown: FC<SelectDropdownProps> = ({
  label,
  placeholder,
  error,
  hint,
  prefix,
  suffix,
  data,
  value,
  onChange,
  onClear,
  hidden,
}) => {
  const [open, setOpen] = useState<boolean>(false);

  if (hidden) return null;
  return (
    <Dropdown
      trigger={
        <Input
          label={label}
          placeholder={placeholder}
          className="flex-1"
          value={value?.label || ""}
          prefix={prefix}
          hint={hint}
          error={error}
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
              suffix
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
      className="flex-1 w-full"
      contentClassName="px-0 w-full"
    >
      <div className="max-h-80 overflow-auto">
        {data?.map((d, i: number) => (
          <div
            key={i}
            className="px-2 py-2 border-b border-base-200 hover:bg-base-200 cursor-pointer"
            onClick={() => {
              onChange?.(d);
              setOpen(false);
            }}
          >
            {d?.label}
          </div>
        ))}
      </div>
    </Dropdown>
  );
};

export default SelectDropdown;
