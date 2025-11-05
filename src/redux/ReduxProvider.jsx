import React from 'react';
import { Provider } from 'react-redux';
import { store } from './store';

export default function ReduxProvider({ children }) {
  React.useEffect(() => {
    import('bootstrap/dist/js/bootstrap.bundle.min.js');
  }, []);
  return <Provider store={store}>{children}</Provider>;
}


