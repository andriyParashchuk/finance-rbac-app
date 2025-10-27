import React, { useState } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, FormControl, InputLabel, Select, MenuItem, RadioGroup, FormControlLabel, Radio, CircularProgress, Box, Typography } from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useDispatch } from 'react-redux';
import { addPayment } from '../features/paymentsSlice';
import { nanoid } from 'nanoid';

export default function AddPaymentModal({ open, onClose }: { open: boolean; onClose: ()=>void }) {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  const schema = Yup.object({
    amount: Yup.number().required('Required').moreThan(0, 'Amount must be > 0'),
    date: Yup.date().required('Required').max(new Date(), 'Date cannot be in the future'),
    status: Yup.mixed().oneOf(['success','pending','failed']).required('Required'),
    type: Yup.mixed().oneOf(['Income','Expense']).required('Required'),
    comment: Yup.string().max(300, 'Max 300 chars'),
  });

  const formik = useFormik({
    initialValues: { amount: '', date: new Date().toISOString().slice(0,10), status: 'success', type: 'Income', comment: '' },
    validationSchema: schema,
    onSubmit: async (values, { resetForm }) => {
      setLoading(true);
      await new Promise(r => setTimeout(r, 500));

      dispatch(addPayment({
        id: nanoid(),
        date: new Date(values.date).toISOString(),
        amount: Number(values.amount),
        status: values.status as any,
        type: values.type as any,
        comment: values.comment || undefined,
      }));

      setLoading(false);
      resetForm();
      onClose();
    }
  });

  return (
    <Dialog open={open} onClose={()=>!loading && onClose()} fullWidth>
      <DialogTitle>Add Payment</DialogTitle>
      <DialogContent>
        <Box component="form" onSubmit={formik.handleSubmit} display="grid" gap={2} mt={1}>
          <TextField
            label="Amount"
            name="amount"
            type="number"
            value={formik.values.amount}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={!!(formik.touched.amount && formik.errors.amount)}
            helperText={formik.touched.amount && formik.errors.amount ? formik.errors.amount : ' '}
            InputProps={{ inputProps:{ min:0, step:0.01 } }}
          />
          <TextField
            label="Date"
            name="date"
            type="date"
            value={formik.values.date}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            InputLabelProps={{ shrink:true }}
            error={!!(formik.touched.date && formik.errors.date)}
            helperText={formik.touched.date && formik.errors.date ? formik.errors.date : ' '}
          />
          <FormControl>
            <InputLabel>Status</InputLabel>
            <Select
              name="status"
              value={formik.values.status}
              onChange={formik.handleChange}
            >
              <MenuItem value="success">Success</MenuItem>
              <MenuItem value="pending">Pending</MenuItem>
              <MenuItem value="failed">Failed</MenuItem>
            </Select>
            {formik.touched.status && formik.errors.status && <Typography color="error" variant="caption">{formik.errors.status}</Typography>}
          </FormControl>
          <FormControl>
            <RadioGroup name="type" value={formik.values.type} onChange={formik.handleChange} row>
              <FormControlLabel value="Income" control={<Radio />} label="Income" />
              <FormControlLabel value="Expense" control={<Radio />} label="Expense" />
            </RadioGroup>
            {formik.touched.type && formik.errors.type && <Typography color="error" variant="caption">{formik.errors.type}</Typography>}
          </FormControl>
          <TextField
            label="Comment"
            name="comment"
            multiline
            rows={3}
            value={formik.values.comment}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={!!(formik.touched.comment && formik.errors.comment)}
            helperText={formik.touched.comment && formik.errors.comment ? formik.errors.comment : ' '}
          />
        </Box>
      </DialogContent>
      <DialogActions sx={{ px:3, pb:2 }}>
        <Button onClick={()=>onClose()} disabled={loading}>Cancel</Button>
        <Button variant="contained" onClick={()=>formik.submitForm()} disabled={loading}>
          {loading ? <CircularProgress size={18} /> : 'Submit'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
