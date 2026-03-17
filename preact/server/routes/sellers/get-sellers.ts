import { db } from '../../lib/db.ts';
import { getRequestUrl, pageContextBase, renderAppPage } from '../utils.ts';

export default async (request: any, reply: any) => {
  const { pathname } = getRequestUrl(request);
  const sellers = await db.getSellers();
  const sortedSellers = [...sellers].sort((a, b) => b.rating - a.rating);

  return renderAppPage(reply, {
    ...pageContextBase(pathname, 'sellers', 'Sellers - CardMarket'),
    sellers: sortedSellers
  });
};
