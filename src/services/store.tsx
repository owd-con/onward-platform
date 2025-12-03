import { invoiceApi } from './invoice/api';
import { notificationApi } from "./notification/api";
import { authApi } from "./auth/api";
import { chatApi } from "./chat/api";
import { companyApi } from "./company/api";
import { locationApi } from "./location/api";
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
import { uploaderApi } from "./uploader/api";
import { userProfileApi } from "./user/profile/api";
import { usergroupApi } from "./usergroup/api";

import { configureStore, type Middleware } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";
import rootReducer from "./reducer";

import { tableApi } from "./table/api";

const persistConfig = {
  key: "root",
  storage,
  blacklist: ["_persist"],
  debug: true,
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

const apiMiddleware: Middleware[] = [
  authApi.middleware,
  tableApi.middleware,
  locationApi.middleware,
  servicesApi.middleware,
  pricingApi.middleware,
  subscribeApi.middleware,
  usergroupApi.middleware,
  orderRequestApi.middleware,
  servicesCategoryApi.middleware,
  orderApi.middleware,
  orderFreightApi.middleware,
  orderOfferApi.middleware,
  userProfileApi.middleware,
  paymentApi.middleware,
  chatApi.middleware,
  orderBidApi.middleware,
  companyApi.middleware,
  notificationApi.middleware,
  uploaderApi.middleware,
  orderRouteApi.middleware,
  invoiceApi.middleware
];

const store = configureStore({
  reducer: persistedReducer,
  devTools: import.meta.env.DEV,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      immutableCheck: false,
      serializableCheck: false,
    }).concat(apiMiddleware),
});

const persistor = persistStore(store);

export { persistor, store };

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
