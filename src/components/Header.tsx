import React from 'react';
import { Box, Typography, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState, AppDispatch } from '../store';
import { setRole } from '../features/roleSlice';

export default function Header(){
  const role = useSelector((s: RootState) => s.role);
  const dispatch = useDispatch();

  return (
    <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
      <Typography variant="h5">Payments</Typography>
      <FormControl size="small">
        <InputLabel id="role-select-label">Role</InputLabel>
        <Select labelId="role-select-label" value={role} label="Role" onChange={(e)=>dispatch(setRole(e.target.value as 'admin' | 'viewer'))}>
          <MenuItem value="admin">admin</MenuItem>
          <MenuItem value="viewer">viewer</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
}
