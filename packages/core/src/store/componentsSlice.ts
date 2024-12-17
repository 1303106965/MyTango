import { createSlice, PayloadAction } from '@reduxjs/toolkit';
// 在 componentsSlice 或者一个单独的 selector 文件中定义
import { RootState } from '../store';  // 引入 RootState 类型

interface ComponentConfig {
  id: string;
  attributes: Record<string, any>;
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
        attributes: {},
        events: {},
        styles: {},
      });
    },
    updateAttributes(
      state,
      action: PayloadAction<{ id: string; attributes: Record<string, any> }>
    ) {
      const component = state.components.find((comp) => comp.id === action.payload.id);
      if (component) {
        component.attributes = { ...component.attributes, ...action.payload.attributes };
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
  updateAttributes,
  updateEvents,
  updateStyles,
  removeComponent,
} = componentsSlice.actions;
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
  return component ? component.styles : null;  // 如果找到了组件，返回它的 events
};
// select获取组件所有属性
export const selectComponentStyleById = (state: RootState, id: string) => {
  // 从组件列表中查找 id 为指定值的组件
  const component = state.components.components.find(comp => comp.id === id);
  return component ? component.attributes : null;  // 如果找到了组件，返回它的 events
};
export type {ComponentsState};
export default componentsSlice.reducer;
