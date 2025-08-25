import { createAction } from "@reduxjs/toolkit";
import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../baseQuery";
import type { TableState } from "./const";

export const $reset = createAction("Table/reset");

type BuildParamsProps = TableState & { downloadable?: boolean };

const buildParams = (table: BuildParamsProps) => {
  const params: Record<string, any> = {
    page: table.page,
    limit: table.limit,
    search: table.textSearch,
    order_by: table.sorting,
    downloadable: table.downloadable,
  };

  // hapus value kosong/null
  Object.keys(params).forEach((key) => {
    if (params[key] === "" || params[key] === 0 || params[key] === null) {
      delete params[key];
    }
  });

  // apply filter
  if (table.filter) {
    for (const key in table.filter) {
      const value = table.filter[key];
      if (value !== "" && value !== null) {
        params[key] = Array.isArray(value) ? value.join(".") : value;
      }
    }
  }

  return params;
};

export const tableApi = createApi({
  reducerPath: "tableApi",
  baseQuery,
  endpoints: (builder) => ({
    getTableData: builder.query<any, { url: string; table: TableState }>({
      query: ({ url, table }) => ({
        url,
        method: "GET",
        params: buildParams(table),
      }),
    }),
    downloadTableData: builder.query<any, { url: string; table: TableState }>({
      query: ({ url, table }) => {
        console.log(table);
        return {
          url,
          method: "GET",
          params: buildParams({ downloadable: true, ...table }),
        };
      },
    }),
  }),
});

export const { useLazyGetTableDataQuery, useLazyDownloadTableDataQuery } =
  tableApi;
