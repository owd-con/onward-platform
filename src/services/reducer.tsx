import { invoiceApi } from './invoice/api';
import { combineReducers } from "@reduxjs/toolkit";
import type { Reducer, UnknownAction } from "redux";
import { notificationApi } from "./notification/api";

import storage from "redux-persist/lib/storage";

import { authApi } from "./auth/api";
import { authReducer, signout } from "./auth/slice";
import { chatApi } from "./chat/api";
import { chatReducer } from "./chat/slice";
import { companyApi } from "./company/api";
import { formReducer } from "./form/slice";
import { locationApi } from "./location/api";
import { notificationReducer } from "./notification/slice";
import { orderApi } from "./order/api";
import { orderBidApi } from "./order/bid/api";
import { orderFreightApi } from "./order/freight/api";
import { orderOfferApi } from "./order/offer/api";
import { orderRequestApi } from "./order/request/api";
import { orderRouteApi } from "./order/routes/api";
import { paymentApi } from "./payment/api";
import { pricingApi } from "./pricing/api";
import { servicesApi } from "./services/api";
import { servicesCategoryApi } from "./services/category/api";
import { subscribeApi } from "./subscribe/api";
import { subscribeReducer } from "./subscribe/slice";
import { tableApi } from "./table/api";
import { tableReducer } from "./table/slice";
import { uploaderApi } from "./uploader/api";
import { userProfileApi } from "./user/profile/api";
import { userProfileReducer } from "./user/profile/slice";
import { usergroupApi } from "./usergroup/api";
import { utilsReducer } from "./utils/slice";
import { requestReducer } from "./order/request/slice";
import { offerReducer } from "./order/offer/slice";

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
  [orderOfferApi.reducerPath]: orderOfferApi.reducer,
  [servicesCategoryApi.reducerPath]: servicesCategoryApi.reducer,
  [orderApi.reducerPath]: orderApi.reducer,
  [orderFreightApi.reducerPath]: orderFreightApi.reducer,
  [chatApi.reducerPath]: chatApi.reducer,
  [userProfileApi.reducerPath]: userProfileApi.reducer,
  [paymentApi.reducerPath]: paymentApi.reducer,
  [orderBidApi.reducerPath]: orderBidApi.reducer,
  [companyApi.reducerPath]: companyApi.reducer,
  [notificationApi.reducerPath]: notificationApi.reducer,
  [uploaderApi.reducerPath]: uploaderApi.reducer,
  [orderRouteApi.reducerPath]: orderRouteApi.reducer,
  [invoiceApi.reducerPath]: invoiceApi.reducer
};

const sliceReducers = {
  form: formReducer,
  table: tableReducer,
  auth: authReducer,
  subscribe: subscribeReducer,
  userProfile: userProfileReducer,
  chat: chatReducer,
  utils: utilsReducer,
  notifications: notificationReducer,
  request: requestReducer,
  offer: offerReducer,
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
