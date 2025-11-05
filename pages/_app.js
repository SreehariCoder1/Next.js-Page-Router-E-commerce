import 'bootstrap/dist/css/bootstrap.min.css';
import '../src/styles/globals.css';
import ReduxProvider from '../src/redux/ReduxProvider.jsx';
import ToastProvider from '../src/components/ToastProvider.jsx';

export default function MyApp({ Component, pageProps }) {
  return (
    <ReduxProvider>
      <Component {...pageProps} />
      <ToastProvider />
    </ReduxProvider>
  );
}