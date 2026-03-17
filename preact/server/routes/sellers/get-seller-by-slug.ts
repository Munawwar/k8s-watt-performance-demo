import { db } from '../../lib/db.ts';
import { getRequestUrl, notFoundContext, pageContextBase, renderAppPage } from '../utils.ts';

export default async (request: any, reply: any) => {
  const url = getRequestUrl(request);
  const page = parseInt(url.searchParams.get('page') || '1', 10);
  const seller = await db.getSellerWithListings(request.params.slug, page, 20);

  if (!seller) {
    return renderAppPage(reply, notFoundContext(url.pathname, 'Seller not found'), 404);
  }

  const cards = await db.findMany<{ id: string; name: string; number: string }>(
    'cards',
    seller.listings.map((listing) => listing.cardId)
  );

  return renderAppPage(reply, {
    ...pageContextBase(url.pathname, 'seller-detail', `${seller.name} - CardMarket`),
    seller,
    cards,
    page
  });
};
