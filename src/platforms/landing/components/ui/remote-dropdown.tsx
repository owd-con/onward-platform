import { useState, useEffect, useRef, type ReactNode } from "react";
import { Button, Dropdown, Input } from "@/components";
import clsx from "clsx";

type RemoteMetaBase = {
  page?: number;
  has_next?: boolean;
};

type RemoteMetaDefault = RemoteMetaBase & {
  total_pages: number;
};

type AsyncState<D> = {
  data?: D;
  isLoading: boolean;
  isSuccess: boolean;
  isError: boolean;
};

type PaginatedPayload<T, M extends RemoteMetaBase = RemoteMetaDefault> = {
  data: T[];
  meta: M;
};

type RemoteDropdownProps<T, M extends RemoteMetaBase = RemoteMetaDefault> = {
  label?: string;

  /** Single mode */
  value?: T | null;
  onChange?: (value: T) => void;

  /** Multi mode */
  multi?: boolean;
  values?: T[];
  onChangeMulti?: (values: T[]) => void;

  onClear?: () => void;
  placeholder?: string;
  suffix?: ReactNode;
  prefix?: ReactNode;
  error?: string;
  required?: boolean;

  renderItem?: (item: T) => ReactNode;
  getLabel?: (item: T) => string;

  fetchData?: (page?: number, search?: string) => void;
  hook?: AsyncState<PaginatedPayload<T, M>>;
  data?: T[];

  className?: string;
  dropdownClassName?: string;
  contentClassName?: string;
};

const RemoteDropdown = <T,>({
  label,
  value,
  values = [],
  multi = false,
  onChange,
  onChangeMulti,
  onClear,
  placeholder,
  prefix,
  suffix,
  renderItem,
  getLabel,
  fetchData,
  hook,
  data = [],
  error,
  required,
}: RemoteDropdownProps<T>) => {
  const [open, setOpen] = useState(false);
  const [currentData, setCurrentData] = useState<T[]>([]);
  const [page, setPage] = useState(1);
  const [hasNext, setHasNext] = useState(false);
  const [search, setSearch] = useState("");
  const searchTimeout = useRef<NodeJS.Timeout | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const handleInputChange = (val: string) => {
    setSearch(val);

    if (searchTimeout.current) clearTimeout(searchTimeout.current);

    searchTimeout.current = setTimeout(() => {
      fetchData?.(1, val);
    }, 300);
  };

  useEffect(() => {
    return () => {
      if (searchTimeout.current) clearTimeout(searchTimeout.current);
    };
  }, []);

  useEffect(() => {
    if (hook && hook.isSuccess && hook.data) {
      const res = hook.data;
      const page = res.meta?.page ?? 1;
      const hasNext = res.meta?.has_next ?? false;
      const newData = res.data ?? [];

      setCurrentData((prev) => (page === 1 ? newData : [...prev, ...newData]));
      setPage(page);
      setHasNext(hasNext);
    } else {
      setCurrentData(data);
    }
  }, [hook?.data, hook?.isSuccess]);

  useEffect(() => {
    if (open && hook) fetchData?.(1, search);
  }, [open, search]);

  const handleScroll = () => {
    if (!listRef.current || !hasNext || hook?.isLoading) return;
    const { scrollTop, scrollHeight, clientHeight } = listRef.current;
    if (scrollTop + clientHeight >= scrollHeight - 10) {
      fetchData?.(page + 1, search);
    }
  };

  const handleSelect = (item: T) => {
    if (multi) {
      if (!values?.some((v) => v === item)) {
        onChangeMulti?.([...(values ?? []), item]);
      }
      setSearch("");
    } else {
      onChange?.(item);
      setSearch("");
      setOpen(false);
    }
  };

  const handleRemove = (index: number) => {
    if (multi) {
      onChangeMulti?.(values.filter((_, i) => i !== index));
    }
  };

  return (
    <div className="w-full">
      <Dropdown
        trigger={
          <Input
            required={required}
            label={label}
            placeholder={placeholder}
            className="flex-1"
            value={
              multi
                ? search
                : (value ? getLabel?.(value) ?? String(value) : "") || search
            }
            prefix={prefix}
            error={error}
            suffix={
              !multi && value ? (
                <Button
                  onClick={onClear}
                  variant="error"
                  shape="circle"
                  size="xs"
                  styleType="soft"
                  className="text-error hover:text-base-100"
                  onMouseDown={(e) => e.preventDefault()}
                >
                  &times;
                </Button>
              ) : (
                suffix
              )
            }
            onFocus={() => setOpen(true)}
            onChange={(e) => handleInputChange(e.target.value)}
          />
        }
        open={open}
        className="flex-1 w-full"
        contentClassName="px-0 w-full"
      >
        <div
          ref={listRef}
          onScroll={handleScroll}
          className="max-h-80 overflow-auto border border-base-200 rounded"
        >
          {currentData.map((item, i) => {
            const selected =
              (!multi && item === value) ||
              (multi && values?.some((v) => v === item));

            return (
              <div
                key={i}
                className={clsx(
                  "px-2 py-3 border-b border-base-200 hover:bg-base-200 cursor-pointer",
                  selected && "text-primary bg-primary/5"
                )}
                onClick={() => handleSelect(item)}
              >
                {renderItem
                  ? renderItem(item)
                  : getLabel?.(item) ?? String(item)}
              </div>
            );
          })}

          {hook?.isLoading && <div className="p-2 text-center">Loading...</div>}
          {!hook?.isLoading && currentData.length === 0 && (
            <div className="p-2 text-center text-gray-500">No data</div>
          )}
          {hook?.isError && !hook?.isLoading && (
            <div className="p-2 text-center text-red-500">
              Failed to load data
            </div>
          )}
        </div>
      </Dropdown>

      {multi && values && values.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-2">
          {values.map((v, i) => (
            <div
              key={i}
              className="flex items-center gap-1 bg-base-200 px-2 py-1 rounded-full text-sm"
            >
              {getLabel?.(v) ?? String(v)}
              <button
                onClick={() => handleRemove(i)}
                className="ml-1 text-error cursor-pointer"
              >
                &times;
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RemoteDropdown;
