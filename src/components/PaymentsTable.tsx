import React, { useMemo, useState } from 'react';
import { Box, Table, TableContainer, Paper, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import type { RootState } from '../store';
import AddPaymentModal from './AddPaymentModal';
import PaymentsHeader from './PaymentsHeader';
import PaymentsList from './PaymentsList';

export default function PaymentsTable() {
  const payments = useSelector((s: RootState) => s.payments);
  const role = useSelector((s: RootState) => s.role);

  const [sortBy, setSortBy] = useState<keyof any>('date');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [filterStatus, setFilterStatus] = useState<'all' | 'success' | 'pending' | 'failed'>('all');
  const [open, setOpen] = useState(false);

  const toggleSort = (col: keyof any) => {
    if (sortBy === col) setSortDir(d => (d === 'asc' ? 'desc' : 'asc'));
    else {
      setSortBy(col);
      setSortDir('asc');
    }
  };

  const filtered = useMemo(() => {
    let arr = payments.slice();
    if (filterStatus !== 'all') arr = arr.filter(p => p.status === filterStatus);
    arr.sort((a, b) => {
      let av = a[sortBy];
      let bv = b[sortBy];
      if (sortBy === 'date') {
        av = new Date(av).getTime();
        bv = new Date(bv).getTime();
      }
      if (av < bv) return sortDir === 'asc' ? -1 : 1;
      if (av > bv) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
    return arr;
  }, [payments, sortBy, sortDir, filterStatus]);

  return (
    <Box>
      <PaymentsHeader
        role={role}
        filterStatus={filterStatus}
        setFilterStatus={setFilterStatus}
        onAdd={() => setOpen(true)}
      />

      <TableContainer component={Paper}>
        <Table>
          <PaymentsList
            payments={filtered}
            toggleSort={toggleSort}
            sortBy={sortBy}
            sortDir={sortDir}
          />
        </Table>
      </TableContainer>

      <AddPaymentModal open={open} onClose={() => setOpen(false)} />
    </Box>
  );
}
