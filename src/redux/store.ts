import { configureStore } from '@reduxjs/toolkit';
import performanceReducer from '../modules/sportsPerformance/store/performanceSlice';

export const store = configureStore({
  reducer: {
    performance: performanceReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
