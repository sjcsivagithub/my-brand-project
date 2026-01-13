// headerSlice.js
// Redux slice for header data

import { createSlice } from "@reduxjs/toolkit";

const headerSlice = createSlice({
  name: "header",
  initialState: {
    data: null
  },
  reducers: {
    setHeaderData(state, action) {
      state.data = action.payload; // store API data
    }
  }
});

export const { setHeaderData } = headerSlice.actions;
export default headerSlice.reducer;
