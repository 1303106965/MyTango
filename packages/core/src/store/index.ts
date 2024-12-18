import { configureStore } from "@reduxjs/toolkit";
import userSlice from "./user";
import goodsSlice from "./goods";
import componentsReducer from './componentsSlice';
export const store = configureStore({
  reducer:{
    user:userSlice.reducer,
    goods:goodsSlice.reducer,
    components:componentsReducer,
  }
})
// 定义 RootState 类型
export type RootState = ReturnType<typeof store.getState>;

// 定义 Dispatch 类型
export type AppDispatch = typeof store.dispatch;

// 导出componentsSlice的所有方法和属性
export * from './componentsSlice';