import React from 'react';
import { Box, Button, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

interface Props {
  role: string;
  filterStatus: 'all' | 'success' | 'pending' | 'failed';
  setFilterStatus: (v: 'all' | 'success' | 'pending' | 'failed') => void;
  onAdd: () => void;
}

export default function PaymentsHeader({ role, filterStatus, setFilterStatus, onAdd }: Props) {
  return (
    <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
      <FormControl size="small">
        <InputLabel id="status-filter-label">Status</InputLabel>
        <Select
          labelId="status-filter-label"
          value={filterStatus}
          label="Status"
          onChange={(e) => setFilterStatus(e.target.value as any)}
          style={{ minWidth: 140 }}
        >
          <MenuItem value="all">All</MenuItem>
          <MenuItem value="success">Success</MenuItem>
          <MenuItem value="pending">Pending</MenuItem>
          <MenuItem value="failed">Failed</MenuItem>
        </Select>
      </FormControl>

      {role === 'admin' && (
        <Button variant="contained" startIcon={<AddIcon />} onClick={onAdd}>
          Add Payment
        </Button>
      )}
    </Box>
  );
}
