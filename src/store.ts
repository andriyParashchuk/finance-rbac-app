import { configureStore } from '@reduxjs/toolkit';
import paymentsReducer from './features/paymentsSlice';
import roleReducer from './features/roleSlice';

export const store = configureStore({
  reducer: {
    payments: paymentsReducer,
    role: roleReducer,
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
