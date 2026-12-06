import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import './styles/tokens.css';
import './styles/base.css';
import { router } from './App.jsx';
import { DataProvider } from './hooks/DataProvider.js';

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  const worker = new URL(import.meta.env.BASE_URL + 'sw.js', document.baseURI);
  navigator.serviceWorker.register(worker, { updateViaCache: 'none' }).catch(() => {});
}

const seedFiles = import.meta.glob('./data/*.json', { eager: true, import: 'default' });
const seed = Object.fromEntries(
  Object.entries(seedFiles).map(([path, records]) => [path.split('/').at(-1).replace('.json', ''), records]),
);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <DataProvider data={seed}>
      <RouterProvider router={router} future={{ v7_startTransition: true }} />
    </DataProvider>
  </StrictMode>,
);
