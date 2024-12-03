import { createSlice } from "@reduxjs/toolkit";

const goodsSlice = createSlice({
  name:'goods-text',
  initialState:{
    name:'iphone',
    price:'$1000'
  },
  reducers:{
    setName(state,action){
      state.name = action.payload
    },
    setPrice(state,action){
      state.price = action.payload
    }
  }
});
export default goodsSlice;