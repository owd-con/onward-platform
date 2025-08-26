import { createSlice } from "@reduxjs/toolkit";

interface subscribeState {
  joined: boolean;
  form: object | null;
}

const defineInitialState = (): subscribeState => ({
  joined: false,
  form: null,
});

export const subscribeSlice = createSlice({
  name: "subscribe",
  initialState: defineInitialState(),
  reducers: {
    joined: (state, action) => {
      state.joined = true;
      state.form = action.payload;
    },
  },
});

export const { joined } = subscribeSlice.actions;
export const subscribeReducer = subscribeSlice.reducer;
