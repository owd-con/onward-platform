import { useDispatch, useSelector } from "react-redux";
import _ from "underscore";

import { useLazyDownloadTableDataQuery, useLazyGetTableDataQuery } from "./api";
import {
  initialized,
  setFilter,
  setLimit,
  setPage,
  setSearch,
  setSorting,
  setTable,
} from "./slice";

import type { RootState } from "../reducer";
import type { TableState } from "./const";
import { useEffect } from "react";
import TableWrapper from "../../components/ui/table/wrapper";
import TableRender from "../../components/ui/table/render";
import TablePagination from "../../components/ui/table/pagination";
import TableTool from "../../components/ui/table/tools";

const useTable = (name: string, config: any) => {
  const dispatch = useDispatch();
  const TableState = useSelector(
    (state: RootState) => state?.table?.data[name]
  );

  const [triggerFetch] = useLazyGetTableDataQuery();
  const [triggerDownload] = useLazyDownloadTableDataQuery();

  const fetchData = async (state: TableState) => {
    try {
      const res = await triggerFetch({ url: state.url, table: state }).unwrap();

      const isSuccess = res?.message === "success";
      const data = isSuccess && Array.isArray(res?.data) ? res?.data : [];
      const total = isSuccess && res?.meta?.total;
      const isEmpty = data?.length === 0;

      dispatch(
        setTable({
          name,
          table: {
            ...state,
            ...res,
            data,
            total,
            isEmpty,
          },
        })
      );
    } catch (err) {
      if (import.meta.env.DEV) {
        console.error("error:", err);
      }

      dispatch(
        setTable({
          name,
          table: {
            ...state,
            data: [],
            total: 0,
            isEmpty: true,
          },
        })
      );
    }
  };

  const boot = () => {
    const merged = {
      ..._.clone(config),
      ...(TableState || {}),
      filter: {
        ...(TableState?.filter || {}),
        ...(config?.filter || {}), // config override tableState
      },
    };

    dispatch(initialized({ name, config: merged }));
    fetchData(merged);
  };

  useEffect(() => {
    boot();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config]);

  const refetch = () => {
    if (!TableState) return;
    fetchData(TableState);
  };

  const updateAndFetch = (updates: object) => {
    const newState = { ...TableState, ...updates };
    fetchData(newState);
  };

  const onPageChange = (page: number) => {
    dispatch(setPage({ name, page }));
    updateAndFetch({ page });
  };

  const onLimitChange = (limit: number) => {
    dispatch(setLimit({ name, limit }));
    updateAndFetch({ limit });
  };

  const onSorted = (sorting: string) => {
    dispatch(setSorting({ name, sorting }));
    updateAndFetch({ sorting });
  };

  const onSearched = (text: string) => {
    dispatch(setSearch({ name, text }));
    updateAndFetch({ textSearch: text });
  };

  const onFilter = (field: string | Record<string, any>, value?: unknown) => {
    if (!TableState) return;

    let newFilter: Record<string, any> = { ...(TableState.filter || {}) };

    if (typeof field === "object") {
      // bulk update
      newFilter = { ...newFilter, ...field };
    } else {
      // single field
      newFilter[field] = value;
    }

    dispatch(
      setFilter({
        name,
        field, // bisa string atau object
        value,
      })
    );

    updateAndFetch({ filter: newFilter, page: 1 });
  };

  const onDownload = () => {
    if (!TableState) return;
    triggerDownload({ url: TableState.url, table: TableState });
  };

  const Render = () => {
    if (!TableState) return null;

    return (
      <TableWrapper>
        <TableRender
          name={name}
          columns={config?.columns}
          onSorted={onSorted}
          onRowClick={config?.onRowClick}
        />
      </TableWrapper>
    );
  };

  const Pagination = () => (
    <TablePagination
      name={name}
      onChangePage={onPageChange}
      onChangeLimit={onLimitChange}
    />
  );

  const Tools = ({
    children,
    downloadable,
  }: {
    children?: React.ReactNode;
    downloadable?: boolean;
  }) => (
    <TableTool
      name={name}
      onSearch={onSearched}
      downloadable={downloadable}
      onDownload={onDownload}
    >
      {children}
    </TableTool>
  );

  return {
    Render,
    Tools,
    Pagination,
    filter: onFilter,
    boot,
    State: TableState,
    refetch,
  };
};

export default useTable;
