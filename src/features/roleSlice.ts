import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

type Role = 'admin' | 'viewer';
const initial: Role = (localStorage.getItem('role') as Role) || 'admin';

const slice = createSlice({
  name: 'role',
  initialState: initial as Role,
  reducers: {
    setRole(_, action: PayloadAction<Role>) {
      localStorage.setItem('role', action.payload);
      return action.payload;
    }
  }
});

export const { setRole } = slice.actions;
export default slice.reducer;
