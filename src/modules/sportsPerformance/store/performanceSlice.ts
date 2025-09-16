import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Performance } from '../models/Performance';
import { defaultConfig } from '../config/config';

interface PerformanceState {
  items: Performance[];
  config: typeof defaultConfig;
}

const initialState: PerformanceState = {
  items: [],
  config: defaultConfig,
};

const performanceSlice = createSlice({
  name: 'performance',
  initialState,
  reducers: {
    addPerformance: (state, action: PayloadAction<Performance>) => {
      state.items.push(action.payload);
    },
    updatePerformance: (state, action: PayloadAction<Performance>) => {
      const index = state.items.findIndex(p => p.id === action.payload.id);
      if (index !== -1) state.items[index] = action.payload;
    },
  },
});

export const { addPerformance, updatePerformance } = performanceSlice.actions;
export default performanceSlice.reducer;
