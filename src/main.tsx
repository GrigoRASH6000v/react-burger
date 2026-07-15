import { Analytic } from '@/context/analytic';
import { store } from '@/store';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';

import { App } from '@components/app/app.tsx';

import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Analytic.Provider value={{ yandexId: 110709172 }}>
      <Provider store={store}>
        <App />
      </Provider>
    </Analytic.Provider>
  </StrictMode>
);
