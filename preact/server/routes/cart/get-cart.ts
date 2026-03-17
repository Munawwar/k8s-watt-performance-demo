import { getRequestUrl, pageContextBase, renderAppPage } from '../utils.ts';

export default async (request: any, reply: any) => {
  const { pathname } = getRequestUrl(request);

  return renderAppPage(reply, {
    ...pageContextBase(pathname, 'cart', 'Shopping Cart - CardMarket')
  });
};
