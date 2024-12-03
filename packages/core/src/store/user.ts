import { createSlice } from "@reduxjs/toolkit";
const userSlice = createSlice({
  name:'user-text',
  initialState:{
    name:'张三',
    gender:'男',
    age:18
  },
  reducers:{
    /**
     * 
     * @param state 
     * @param object action
     * action.type
     * action.payload
     *  
     */
    setName(state, action){
      // return {
      //   ...state,
      //   name:action.payload
      // }
      state.name = action.payload
    },
    setGender(state,action){
      state.gender = action.payload
    },
    setAge(state,action){
      state.age = action.payload
    }
  }
});
export default userSlice;