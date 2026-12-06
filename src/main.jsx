import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import './styles/tokens.css';
import './styles/base.css';
import { App } from './App.jsx';
import { DataProvider } from './hooks/DataProvider.js';

const seedFiles = import.meta.glob('./data/*.json', { eager: true, import: 'default' });
const seed = Object.fromEntries(
  Object.entries(seedFiles).map(([path, records]) => [path.split('/').at(-1).replace('.json', ''), records]),
);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <DataProvider data={seed}>
      <HashRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
      </HashRouter>
    </DataProvider>
  </StrictMode>,
);
