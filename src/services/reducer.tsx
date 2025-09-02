import { combineReducers } from "@reduxjs/toolkit";
import type { Reducer, UnknownAction } from "redux";

import storage from "redux-persist/lib/storage";

import { paymentApi } from "./payment/api";
import { orderOfferApi } from "./order/offer/api";
import { userProfileReducer } from "./user/profile/slice";
import { userProfileApi } from "./user/profile/api";
import { authApi } from "./auth/api";
import { authReducer, signout } from "./auth/slice";
import { locationApi } from "./location/api";
import { orderApi } from "./order/api";
import { orderFreightApi } from "./order/freight/api";
import { orderRequestApi } from "./order/request/api";
import { pricingApi } from "./pricing/api";
import { servicesApi } from "./services/api";
import { servicesCategoryApi } from "./services/category/api";
import { subscribeApi } from "./subscribe/api";
import { subscribeReducer } from "./subscribe/slice";
import { usergroupApi } from "./usergroup/api";
import { tableApi } from "./table/api";
import { chatApi } from "./chat/api";
import { chatReducer } from "./chat/slice";
import { formReducer } from "./form/slice";
import { tableReducer } from "./table/slice";
import { companyApi } from "./company/api";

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
  [orderFreightApi.reducerPath]: orderFreightApi.reducer,
  [chatApi.reducerPath]: chatApi.reducer,
  [userProfileApi.reducerPath]: userProfileApi.reducer,
  [orderOfferApi.reducerPath]: orderOfferApi.reducer,
  [paymentApi.reducerPath]: paymentApi.reducer,
  [companyApi.reducerPath]: companyApi.reducer,
};

const sliceReducers = {
  form: formReducer,
  table: tableReducer,
  auth: authReducer,
  subscribe: subscribeReducer,
  userProfile: userProfileReducer,
  chat: chatReducer,
};

const appReducer = combineReducers({
  ...apiReducers,
  ...sliceReducers,
});

export type AppState = ReturnType<typeof appReducer>;

const rootReducer: Reducer<AppState, UnknownAction> = (state, action) => {
  if (action.type === signout.type) {
    storage.removeItem("persist:root");
    state = undefined;
  }
  return appReducer(state, action);
};

export default rootReducer;
