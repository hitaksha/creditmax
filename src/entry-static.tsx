import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import App from './App';
import { loadRoute, routes } from './routes';
import { blogPosts } from './data/blogPosts';

export const paths = [
  '/',
  ...routes.flatMap(({ path }) => path === '/blog/:slug' ? blogPosts.map(({ slug }) => '/blog/' + slug) : [path]),
];

export async function render(path: string) {
  const initialRoute = await loadRoute(path);
  const body = renderToString(<StaticRouter location={path}><App initialRoute={initialRoute} /></StaticRouter>);
  const { title, meta, link } = Helmet.renderStatic();
  return { body, head: title.toString() + meta.toString() + link.toString() };
}
