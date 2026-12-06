import { useLayoutEffect, useRef } from 'react';
import { Brand } from '../Brand/Brand.jsx';
import { SearchField } from '../SearchField/SearchField.jsx';
import './AppHeader.css';

export const appSearchId = 'app-search';

export function AppHeader({ query, onChange, onSubmit, searchActive = false }) {
  const header = useRef(null);

  useLayoutEffect(() => {
    const element = header.current;
    const root = document.documentElement;
    const reserve = () => root.style.setProperty('--header-reserve', `${element.offsetHeight}px`);
    reserve();
    const observer = new ResizeObserver(reserve);
    observer.observe(element);
    return () => {
      observer.disconnect();
      root.style.removeProperty('--header-reserve');
    };
  }, []);

  return <header className={`app-header ${searchActive ? 'app-header--search-active' : ''}`} ref={header}>
    <Brand className="app-header__brand" />
    <form className="app-header__search" role="search" onSubmit={onSubmit}>
      <SearchField id={appSearchId} name="q" value={query} onChange={onChange} submit />
    </form>
  </header>;
}
