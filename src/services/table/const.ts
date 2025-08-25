export interface TableState {
  url: string;
  columns: any[];
  filter: Record<string, any>;
  total: number;
  page: number;
  limit: number;
  sorting: string;
  queryString: string;
  textSearch: string;
  isEmpty: boolean;
  showFilter: boolean;
  data: any;
  loading: boolean;
}

const tableState: TableState = {
  url: "",
  columns: [],
  filter: {},
  total: 0,
  page: 1,
  limit: 25,
  sorting: "",
  queryString: "",
  textSearch: "",
  isEmpty: false,
  showFilter: false,
  data: null,
  loading: false,
};

export default tableState;
