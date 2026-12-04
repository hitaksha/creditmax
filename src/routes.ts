import { lazy } from 'react';
import { matchPath } from 'react-router-dom';
import Home from './pages/Home';

export const homeRoute = { path: '/', Component: Home };

const lazyRoutes = [
  { path: '/about-us', load: () => import('./pages/AboutUs') },
  { path: '/business-loan', load: () => import('./pages/BusinessLoan') },
  { path: '/mortgage-loan', load: () => import('./pages/MortgageLoan') },
  { path: '/home-loan', load: () => import('./pages/HomeLoan') },
  { path: '/personal-loan', load: () => import('./pages/PersonalLoan') },
  { path: '/emi-calculator', load: () => import('./pages/EMICalculator') },
  { path: '/debt-payoff', load: () => import('./pages/DebtPayoffCalculator') },
  { path: '/case-studies', load: () => import('./pages/CaseStudies') },
  { path: '/case-studies/business-loan-with-minus-one-cibil', load: () => import('./pages/CaseStudies') },
  { path: '/blog', load: () => import('./pages/Blog') },
  { path: '/blog/:slug', load: () => import('./pages/BlogPost') },
  { path: '/contact', load: () => import('./pages/Contact') },
  { path: '/partner-program', load: () => import('./pages/PartnerProgram') },
  { path: '/partner-signup', load: () => import('./pages/PartnerSignup') },
];

export const routes = lazyRoutes.map(route => ({ ...route, Component: lazy(route.load) }));

export async function loadRoute(pathname: string) {
  if (pathname === '/') return homeRoute;
  const route = routes.find(({ path }) => matchPath(path, pathname));
  return route && { path: route.path, Component: (await route.load()).default };
}
