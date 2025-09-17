// services/offer/slice.ts
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type OfferState = {
  reload: boolean;
};

const initialState: OfferState = {
  reload: false,
};

const offerSlice = createSlice({
  name: "offer",
  initialState,
  reducers: {
    setOfferReload(state, action: PayloadAction<boolean>) {
      state.reload = action?.payload;
    },
  },
});

export const { setOfferReload } = offerSlice.actions;
export const offerReducer = offerSlice.reducer;
