import { createSlice, PayloadAction } from '@reduxjs/toolkit';
// 在 componentsSlice 或者一个单独的 selector 文件中定义
import { RootState } from '../store';  // 引入 RootState 类型

interface ComponentConfig {
  id: string;
  basic: Record<string, any>;
  events: Record<string, any>;
  styles: Record<string, any>;
}

interface ComponentsState {
  components: ComponentConfig[];
}

const initialState: ComponentsState = {
  components: [],
};

const componentsSlice = createSlice({
  name: 'components',
  initialState,
  reducers: {
    addComponent(state, action: PayloadAction<{ id: string }>) {
      state.components.push({
        id: action.payload.id,
        basic: {},
        events: {},
        styles: {},
      });
    },
    updateBasic(
      state,
      action: PayloadAction<{ id: string; basic: Record<string, any> }>
    ) {
      const component = state.components.find((comp) => comp.id === action.payload.id);
      console.log(component,action.payload.id,'payload.idpayload.idpayload.idpayload.id');
      if (component) {
        component.basic = { ...component.basic, ...action.payload.basic };
      }
    },
    updateEvents(
      state,
      action: PayloadAction<{ id: string; events: Record<string, any> }>
    ) {
      const component = state.components.find((comp) => comp.id === action.payload.id);
      if (component) {
        component.events = { ...component.events, ...action.payload.events };
      }
    },
    updateStyles(
      state,
      action: PayloadAction<{ id: string; styles: Record<string, any> }>
    ) {
      const component = state.components.find((comp) => comp.id === action.payload.id);
      if (component) {
        component.styles = { ...component.styles, ...action.payload.styles };
      }
    },
    removeComponent(state, action: PayloadAction<{ id: string }>) {
      state.components = state.components.filter((comp) => comp.id !== action.payload.id);
    },
  },
});

export const {
  addComponent,
  updateBasic,
  updateEvents,
  updateStyles,
  removeComponent,
} = componentsSlice.actions;

// select获取是否含有某个组件
// 添加一个 selector，用于查询是否存在某个 id
export const selectHasComponentById = (state: ComponentsState, id: string) =>
  state.components.find((component) => component.id === id);
// select获取组件所有属性
export const selectComponentById = (state: RootState, id: string) => {
  // 从组件列表中查找 id 为指定值的组件
  const component = state.components.components.find(comp => comp.id === id);
  return component ? component : null;  // 如果找到了组件，返回它的 events
};
// select获取组件所有事件
export const selectComponentEventById = (state: RootState, id: string) => {
  // 从组件列表中查找 id 为指定值的组件
  const component = state.components.components.find(comp => comp.id === id);
  return component ? component.events : null;  // 如果找到了组件，返回它的 events
};
// select获取组件所有属性
export const selectComponentAttributeById = (state: RootState, id: string) => {
  // 从组件列表中查找 id 为指定值的组件
  const component = state.components.components.find(comp => comp.id === id);
  return component ? component.basic : null;  // 如果找到了组件，返回它的 events
};
// select获取组件所有属性
export const selectComponentStyleById = (state: RootState, id: string) => {
  // 从组件列表中查找 id 为指定值的组件
  const component = state.components.components.find(comp => comp.id === id);
  return component ? component.styles : null;  // 如果找到了组件，返回它的 events
};
export type {ComponentsState};
export default componentsSlice.reducer;
