import { db } from '../../lib/db.ts';
import { getRequestUrl, notFoundContext, pageContextBase, renderAppPage } from '../utils.ts';

export default async (request: any, reply: any) => {
  const { pathname } = getRequestUrl(request);
  const card = await db.getCardWithListings(request.params.id);

  if (!card) {
    return renderAppPage(reply, notFoundContext(pathname, 'Card not found'), 404);
  }

  const [set, game, sellers] = await Promise.all([
    db.getSetBySlug(card.setId.replace(`${card.gameId}-`, '').replace(/-set-\d+$/, '')),
    db.getGameBySlug(card.gameId),
    db.getSellers()
  ]);

  return renderAppPage(reply, {
    ...pageContextBase(pathname, 'card-detail', `${card.name} - CardMarket`),
    card,
    set,
    game,
    sellers
  });
};
