import { useCallback } from 'react';
import { Link, resolvePath, useLocation, useNavigate, useResolvedPath } from 'react-router-dom';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';

export function MotionLink({ to, ...props }) {
  const { pathname } = useLocation();
  const destination = useResolvedPath(to);
  const reduced = useReducedMotion();
  return <Link to={to} viewTransition={!reduced && destination.pathname !== pathname} {...props} />;
}

export function useMotionNavigate() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const reduced = useReducedMotion();
  return useCallback((to, options) => {
    if (typeof to === 'number') return navigate(to);
    return navigate(to, { ...options, viewTransition: !reduced && resolvePath(to, pathname).pathname !== pathname });
  }, [navigate, pathname, reduced]);
}
