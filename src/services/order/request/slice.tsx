// services/request/slice.ts
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type RequestState = {
  reload: boolean;
};

const initialState: RequestState = {
  reload: false,
};

const requestSlice = createSlice({
  name: "request",
  initialState,
  reducers: {
    setRequestReload(state, action: PayloadAction<boolean>) {
      state.reload = action?.payload;
    },
  },
});

export const { setRequestReload } = requestSlice.actions;
export const requestReducer = requestSlice.reducer;
