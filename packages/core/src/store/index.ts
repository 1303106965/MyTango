import { configureStore } from "@reduxjs/toolkit";
import userSlice from "./user";
import goodsSlice from "./goods";
export const store = configureStore({
  reducer:{
    user:userSlice.reducer,
    goods:goodsSlice.reducer
  }
})