import { useState, useEffect, useRef, type ReactNode } from "react";
import { Button, Dropdown, Input } from "@/components";
import clsx from "clsx";

type RemoteMetaBase = {
  page?: number;
  has_next?: boolean;
};

// Default meta (extendable)
type RemoteMetaDefault = RemoteMetaBase & {
  total_pages: number;
};

// Common async-state shape (like RTK Query results)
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
  value: T | null;
  onChange?: (value: T) => void;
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

  /** Optional classNames */
  className?: string;
  dropdownClassName?: string;
  contentClassName?: string;
};

const RemoteDropdown = <T,>({
  label,
  value,
  onChange,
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

  const handleInputChange = (val: string) => {
    setSearch(val);

    if (searchTimeout.current) clearTimeout(searchTimeout.current);

    searchTimeout.current = setTimeout(() => {
      // trigger fetch dengan search term
      fetchData?.(1, val);
    }, 300); // 300ms debounce
  };

  // optional: clear timeout on unmount
  useEffect(() => {
    return () => {
      if (searchTimeout.current) clearTimeout(searchTimeout.current);
    };
  }, []);

  const listRef = useRef<HTMLDivElement>(null);

  // Watch result from hook
  useEffect(() => {
    if (hook && hook.isSuccess && hook.data) {
      const res = hook.data;

      // pastikan meta ada, kalau nggak kasih default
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

  // Initial fetch or search
  useEffect(() => {
    if (open && hook) fetchData?.(1, search);
  }, [open, search]);

  // Infinite scroll
  const handleScroll = () => {
    if (!listRef.current || !hasNext || hook?.isLoading) return;
    const { scrollTop, scrollHeight, clientHeight } = listRef.current;
    if (scrollTop + clientHeight >= scrollHeight - 10) {
      fetchData?.(page + 1, search);
    }
  };

  return (
    <Dropdown
      trigger={
        <Input
          required={required}
          label={label}
          placeholder={placeholder}
          className="flex-1"
          value={(value ? getLabel?.(value) ?? String(value) : "") || search}
          prefix={prefix}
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
        {currentData.map((item, i) => (
          <div
            key={i}
            className={clsx(
              "px-2 py-3 border-b border-base-200 hover:bg-base-200 cursor-pointer",
              item === value && "text-primary bg-primary/5 "
            )}
            onClick={() => {
              onChange?.(item);
              setSearch("");
              setOpen(false);
            }}
          >
            {renderItem ? renderItem(item) : getLabel?.(item) ?? String(item)}
          </div>
        ))}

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
  );
};

export default RemoteDropdown;
