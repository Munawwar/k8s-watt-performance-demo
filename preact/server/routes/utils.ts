import { renderPage } from '../render-page.ts';

export function getRequestUrl(request: { url: string }) {
  return new URL(request.url, 'http://localhost');
}

export async function renderAppPage(
  reply: any,
  pageContext: Record<string, any>,
  statusCode = 200
) {
  const html = await renderPage({
    pageName: 'app',
    pageContext,
    urlPathname: pageContext.urlPathname,
    headPrepend: `<title>${pageContext.title || 'CardMarket - Trading Card Marketplace'}</title>`
  });

  return reply.status(statusCode).header('Content-Type', 'text/html').send(html);
}

export function pageContextBase(urlPathname: string, route: string, title: string) {
  return { urlPathname, route, title };
}

export function notFoundContext(urlPathname: string, message: string) {
  return {
    urlPathname,
    route: 'not-found',
    title: '404 - Not Found',
    message
  };
}
