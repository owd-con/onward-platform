// types/table.ts
import React from "react";

export interface TableColumn<T = any> {
  title: string;
  field: keyof T | string;
  alias?: string;
  sortable?: boolean;
  width?: number | string;
  headerClass?: string;
  class?: string;
  format_number?: boolean;
  component?: (row: T) => React.ReactNode;
}

export type TableColumns<T = any> = Record<string, TableColumn<T>>;

export interface TableRenderProps<T = any> {
  name: string;
  columns: TableColumns<T>;
  onSorted: (field: string) => void;
  onRowClick?: (row: T) => void;
}
