import { pricingApi } from './pricing/api';
import { servicesApi } from "./services/api";
import { locationApi } from "./location/api";
import { combineReducers } from "@reduxjs/toolkit";

import { tableApi } from "./table/api";

import { tableReducer } from "./table/slice";
import { formReducer } from "./form/slice";

// gabungkan semua API slice reducers
const apiReducers = {
[tableApi.reducerPath]: tableApi.reducer,
  [locationApi.reducerPath]: locationApi.reducer,
  [servicesApi.reducerPath]: servicesApi.reducer,
  [pricingApi.reducerPath]: pricingApi.reducer
};

const sliceReducers = {
  form: formReducer,
  table: tableReducer,
};

// gabungkan semua reducer
const rootReducer = combineReducers({
  ...apiReducers,
  ...sliceReducers,
});

export default rootReducer;
