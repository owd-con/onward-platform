import { orderFreightApi } from './order/freight/api';
import { orderApi } from './order/api';
import { servicesCategoryApi } from './services/category/api';
import { orderRequestApi } from './order/request/api';
import { usergroupApi } from "./usergroup/api";
import { subscribeReducer } from "./subscribe/slice";
import { subscribeApi } from "./subscribe/api";
import { authReducer } from "./auth/slice";
import { authApi } from "./auth/api";
import { pricingApi } from "./pricing/api";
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
  [pricingApi.reducerPath]: pricingApi.reducer,
  [authApi.reducerPath]: authApi.reducer,
  [subscribeApi.reducerPath]: subscribeApi.reducer,
  [usergroupApi.reducerPath]: usergroupApi.reducer,
  [orderRequestApi.reducerPath]: orderRequestApi.reducer,
  [servicesCategoryApi.reducerPath]: servicesCategoryApi.reducer,
  [orderApi.reducerPath]: orderApi.reducer,
  [orderFreightApi.reducerPath]: orderFreightApi.reducer
};

const sliceReducers = {
  form: formReducer,
  table: tableReducer,
  auth: authReducer,
  subscribe: subscribeReducer,
};

// gabungkan semua reducer
const rootReducer = combineReducers({
  ...apiReducers,
  ...sliceReducers,
});

export default rootReducer;
