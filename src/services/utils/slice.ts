import { createSlice } from "@reduxjs/toolkit";

interface utilsState {
  fallback: string;
}

const defineInitialState = (): utilsState => ({
  fallback: "",
});

export const utilsSlice = createSlice({
  name: "utils",
  initialState: defineInitialState(),
  reducers: {
    setFallback: (state, action) => {
      state.fallback = action.payload;
    },
  },
});

export const { setFallback } = utilsSlice.actions;
export const utilsReducer = utilsSlice.reducer;
