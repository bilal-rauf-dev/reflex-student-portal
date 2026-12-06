import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import './styles/tokens.css';
import './styles/base.css';
import { router } from './App.jsx';
import { DataProvider } from './hooks/DataProvider.js';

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
