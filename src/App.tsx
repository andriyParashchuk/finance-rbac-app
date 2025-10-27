import React from 'react';
import { Provider } from 'react-redux';
import { store } from './store';
import { Container } from '@mui/material';
import Header from './components/Header';
import PaymentsTable from './components/PaymentsTable';

export default function App(){
  return (
    <Provider store={store}>
      <Container sx={{py: 4}}>
        <Header />
        <PaymentsTable />
      </Container>
    </Provider>
  );
}
