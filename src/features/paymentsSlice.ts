import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { faker } from '@faker-js/faker';

export type Status = 'success' | 'pending' | 'failed';
export type Type = 'Income' | 'Expense';

export interface Payment {
  id: string;
  date: string;
  amount: number;
  status: Status;
  type: Type;
  comment?: string;
}

const paymentsSlice = createSlice({
  name: 'payments',
  initialState: [] as Payment[],
  reducers: {
    addPayment(state, action: PayloadAction<Payment>) {
      state.unshift(action.payload);
    }
  }
});

export const { addPayment } = paymentsSlice.actions;
export default paymentsSlice.reducer;