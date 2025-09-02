import type { Company, User } from "@/services/types";
import { createSlice } from "@reduxjs/toolkit";

interface userProfileState {
  user: User | null;
  company: Company | null;
}

const defineInitialState = (): userProfileState => ({
  user: null,
  company: null,
});

export const userProfileSlice = createSlice({
  name: "userProfile",
  initialState: defineInitialState(),
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
    },
    setCompany: (state, action) => {
      state.company = action.payload;
    },
  },
});

export const { setUser, setCompany } = userProfileSlice.actions;
export const userProfileReducer = userProfileSlice.reducer;
