import { db } from '../../lib/db.ts';
import { getRequestUrl, notFoundContext, pageContextBase, renderAppPage } from '../utils.ts';

export default async (request: any, reply: any) => {
  const url = getRequestUrl(request);
  const page = parseInt(url.searchParams.get('page') || '1', 10);
  const set = await db.getSetWithCards(request.params.slug, page, 24);

  if (!set) {
    return renderAppPage(reply, notFoundContext(url.pathname, 'Set not found'), 404);
  }

  return renderAppPage(reply, {
    ...pageContextBase(url.pathname, 'set-detail', `${set.name} - CardMarket`),
    set,
    page
  });
};
