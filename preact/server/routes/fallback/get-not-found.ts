import { getRequestUrl, notFoundContext, renderAppPage } from '../utils.ts';

export default async (request: any, reply: any) => {
  const { pathname } = getRequestUrl(request);
  return renderAppPage(reply, notFoundContext(pathname, 'The requested page could not be found.'), 404);
};
