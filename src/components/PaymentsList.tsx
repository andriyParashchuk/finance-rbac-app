import React from 'react';
import { TableHead, TableRow, TableCell, TableBody, Tooltip, Typography } from '@mui/material';
import type { Payment } from '../store/slices/paymentsSlice';

interface Props {
  payments: Payment[];
  toggleSort: (col: keyof Payment) => void;
  sortBy: keyof Payment;
  sortDir: 'asc' | 'desc';
}

export default function PaymentsList({ payments, toggleSort, sortBy, sortDir }: Props) {
  return (
    <>
      <TableHead>
        <TableRow>
          <TableCell onClick={() => toggleSort('date')} style={{ cursor: 'pointer' }}>Date</TableCell>
          <TableCell onClick={() => toggleSort('amount')} style={{ cursor: 'pointer' }}>Amount</TableCell>
          <TableCell onClick={() => toggleSort('status')} style={{ cursor: 'pointer' }}>Status</TableCell>
          <TableCell onClick={() => toggleSort('type')} style={{ cursor: 'pointer' }}>Type</TableCell>
          <TableCell onClick={() => toggleSort('comment')} style={{ cursor: 'pointer' }}>Comment</TableCell>
        </TableRow>
      </TableHead>

      <TableBody>
        {payments.length === 0 ? (
          <TableRow>
            <TableCell colSpan={5} align="center">
              <Typography>No payments yet…</Typography>
            </TableCell>
          </TableRow>
        ) : (
          payments.map((p) => (
            <TableRow key={p.id}>
              <TableCell>{new Date(p.date).toLocaleString()}</TableCell>
              <TableCell>{p.amount.toFixed(2)}</TableCell>
              <TableCell>
                <Tooltip title={`Status: ${p.status}`}>
                  <span>{p.status}</span>
                </Tooltip>
              </TableCell>
              <TableCell>{p.type}</TableCell>
              <TableCell>{p.comment || '-'}</TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </>
  );
}
