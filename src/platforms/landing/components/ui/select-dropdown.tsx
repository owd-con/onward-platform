import { useState, type ReactNode } from "react";
import { Button, Dropdown, Input } from "@/components";

type SelectDropdownProps<T> = {
  label?: string;
  data: T[];
  value: T | null;
  onChange?: (value: T) => void;
  onClear?: () => void;
  error?: string;
  placeholder?: string;
  suffix?: ReactNode;

  /** Optional custom render for each dropdown item */
  renderItem?: (item: T) => ReactNode;

  /** Optional function to get string label for input display */
  getLabel?: (item: T) => string;
};

const SelectDropdown = <T,>({
  label,
  data,
  value,
  onChange,
  onClear,
  error,
  suffix,
  placeholder,
  renderItem,
  getLabel,
}: SelectDropdownProps<T>) => {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <Dropdown
      trigger={
        <Input
          label={label}
          placeholder={placeholder}
          className="flex-1"
          value={value ? getLabel?.(value) ?? String(value) : ""}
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
            if (e.target.value === "") onClear?.();
          }}
        />
      }
      open={open}
      className="flex-1"
      contentClassName="px-0 w-full"
    >
      <div className="max-h-80 overflow-auto">
        {data.map((item, i) => (
          <div
            key={i}
            className="px-2 py-3 border-b border-base-200 hover:bg-base-200 cursor-pointer"
            onClick={() => {
              onChange?.(item);
              setOpen(false);
            }}
          >
            {renderItem ? renderItem(item) : getLabel?.(item) ?? String(item)}
          </div>
        ))}
      </div>
    </Dropdown>
  );
};

export default SelectDropdown;
