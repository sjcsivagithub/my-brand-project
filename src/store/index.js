// index.js
// Central Redux store configuration

import { configureStore } from "@reduxjs/toolkit";
import headerReducer from "./headerSlice";

export const store = configureStore({
  reducer: {
    header: headerReducer
  }
});
