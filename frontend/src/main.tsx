import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ConfigProvider } from 'antd';
import enUS from 'antd/locale/en_US';
import App from './App';
import { store } from './store';
import './i18n';
import './styles/index.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <ConfigProvider
          locale={enUS}
          theme={{
            token: {
              colorPrimary: '#0b6e6e',
              fontFamily: "'Source Sans 3', system-ui, sans-serif",
              borderRadius: 6,
            },
          }}
        >
          <App />
        </ConfigProvider>
      </QueryClientProvider>
    </Provider>
  </StrictMode>,
);
