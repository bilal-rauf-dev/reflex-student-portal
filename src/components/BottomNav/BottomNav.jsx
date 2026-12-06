import { useLayoutEffect, useRef, useSyncExternalStore } from 'react';
import { Bell, CalendarDays, ChartNoAxesColumn, CircleHelp, House, Inbox, ReceiptText, Search, UserRound } from 'lucide-react';
import { MotionLink as Link } from '../Motion/MotionLink.jsx';
import { Brand } from '../Brand/Brand.jsx';
import { useTranslation } from '../../hooks/useTranslation.js';
import './BottomNav.css';

export const primaryNavigation = [
  { id: 'home', to: '/', label: 'nav.home', icon: House },
  { id: 'search', to: '/search', label: 'search.title', icon: Search },
  { id: 'alerts', to: '/alerts', label: 'component.nav.alerts', icon: Bell },
  { id: 'profile', to: '/profile', label: 'component.nav.profile', icon: UserRound },
];

export const sectionNavigation = [
  { id: 'progress', to: '/progress', label: 'nav.progress', icon: ChartNoAxesColumn },
  { id: 'registration', to: '/registration', label: 'nav.registration', icon: CalendarDays },
  { id: 'fees', to: '/fees', label: 'nav.fees', icon: ReceiptText },
  { id: 'requests', to: '/requests', label: 'nav.requests', icon: Inbox },
  { id: 'settings', to: '/settings/display', label: 'nav.settings', icon: CircleHelp },
];

const previousRails = new Map();
const desktopQuery = '(min-width: 1024px)';
function subscribeDesktop(listener) {
  const query = window.matchMedia(desktopQuery);
  query.addEventListener('change', listener);
  return () => query.removeEventListener('change', listener);
}
const isDesktop = () => window.matchMedia(desktopQuery).matches;

export function BottomNav({ active = 'home', section, currentPath, search, preview }) {
  const { t, dir } = useTranslation();
  const desktop = useSyncExternalStore(subscribeDesktop, isDesktop);
  const sidebar = preview ? preview === 'sidebar' : desktop;
  const list = useRef(null);
  const nav = useRef(null);
  const rail = useRef(null);

  useLayoutEffect(() => {
    const items = list.current;
    const marker = rail.current;
    const shell = !preview && nav.current.closest('.shell');
    const links = [...items.querySelectorAll('[data-nav-id]')];
    const railKey = `${dir}-${sidebar}`;
    let firstMeasurement = true;
    function placeRail() {
      if (shell && !sidebar) shell.style.setProperty('--nav-reserve', `${nav.current.offsetHeight}px`);
      const activeId = sidebar ? section ?? active : active;
      const selected = links.find((link) => link.dataset.navId === activeId);
      if (!selected) return;
      const inlineOffset = dir === 'rtl'
        ? selected.offsetLeft + selected.offsetWidth - items.clientWidth : selected.offsetLeft;
      const transform = sidebar ? `translateY(${selected.offsetTop}px)` : `translateX(${inlineOffset}px)`;
      Object.assign(marker.style, {
        inlineSize: sidebar ? 'var(--rail-size)' : `${selected.offsetWidth}px`,
        blockSize: sidebar ? `${selected.offsetHeight}px` : 'var(--rail-size)',
      });
      if (firstMeasurement && !preview && previousRails.has(railKey)) {
        marker.style.transform = previousRails.get(railKey);
        marker.getBoundingClientRect();
      }
      marker.style.transform = transform;
      if (!preview) previousRails.set(railKey, transform);
      firstMeasurement = false;
    }
    placeRail();
    const observer = new ResizeObserver(placeRail);
    observer.observe(items);
    if (shell && !sidebar) observer.observe(nav.current);
    links.forEach((link) => observer.observe(link));
    return () => {
      observer.disconnect();
      if (shell) shell.style.removeProperty('--nav-reserve');
    };
  }, [active, section, dir, sidebar, preview]);

  function renderLink({ id, to, label, icon: Icon }, isSection) {
    const current = isSection ? sidebar && id === section : id === active && !(sidebar && section);
    return <Link to={to} className={`nav__link ${current ? 'nav__link--active' : ''}`}
      key={id} data-nav-id={id}
      aria-current={current ? (to === currentPath ? 'page' : 'location') : undefined}>
      <Icon size={24} aria-hidden="true" /><span>{t(label)}</span>
    </Link>;
  }

  return <nav ref={nav} className={`app-nav ${preview ? `app-nav--sample app-nav--${preview}` : ''}`}
    aria-label={t('component.nav.label')}>
    <div className="nav__brand">
      <Brand />
    </div>
    <div className="nav__list">
      {search && <div className="nav__search">{search}</div>}
      <div className="nav__items" ref={list}>
        <span className="nav__rail" ref={rail} aria-hidden="true" />
        <div className="nav__primary">{primaryNavigation.map((item) => renderLink(item, false))}</div>
        <div className="nav__sections">{sectionNavigation.map((item) => renderLink(item, true))}</div>
      </div>
    </div>
  </nav>;
}
