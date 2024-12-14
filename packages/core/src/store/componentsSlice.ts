import { createSlice, PayloadAction } from '@reduxjs/toolkit';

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

export type {ComponentsState};
export default componentsSlice.reducer;
