import { db } from '../../lib/db.ts';
import { getRequestUrl, notFoundContext, pageContextBase, renderAppPage } from '../utils.ts';

export default async (request: any, reply: any) => {
  const { pathname } = getRequestUrl(request);
  const game = await db.getGameWithSets(request.params.slug);

  if (!game) {
    return renderAppPage(reply, notFoundContext(pathname, 'Game not found'), 404);
  }

  return renderAppPage(reply, {
    ...pageContextBase(pathname, 'game-detail', `${game.name} - CardMarket`),
    game
  });
};
