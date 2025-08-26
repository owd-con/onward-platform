import React from "react";
import { IoCloudDownload } from "react-icons/io5";
import { Button } from "../button";
import { useSelector } from "react-redux";
import type { RootState } from "../../../services/store";

interface TableToolProps {
  name: string;
  onSearch?: (text: string) => void;
  children?: React.ReactNode;
  downloadable?: boolean;
  onDownload?: () => void;
}

const TableTool: React.FC<TableToolProps> = ({
  name,
  onSearch,
  children,
  downloadable = false,
  onDownload,
}) => {
  const StateSearch = useSelector(
    (state: RootState) => state?.table?.data[name]?.textSearch
  );

  const [searchTerm, setSearchTerm] = React.useState("");

  React.useEffect(() => {
    if (StateSearch === "") return;
    setSearchTerm(StateSearch);
  }, [StateSearch]);

  React.useEffect(() => {
    if (StateSearch === searchTerm) return;

    const delayDebounceFn = setTimeout(() => {
      onSearch?.(searchTerm);
    }, 1000);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);

  return (
    <div className="ml-auto flex place-items-center gap-3">
      <input
        placeholder="Search ..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="input input-default input-sm h-8 !min-w-52"
      />
      {children && <div className="flex-1 flex gap-3">{children}</div>}
      {downloadable && (
        <Button
          onClick={onDownload}
          size="sm"
          variant="accent"
          className="text-base-100"
        >
          <IoCloudDownload />
        </Button>
      )}
    </div>
  );
};

export default TableTool;
