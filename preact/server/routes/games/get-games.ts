import { db } from '../../lib/db.ts';
import { getRequestUrl, pageContextBase, renderAppPage } from '../utils.ts';

export default async (request: any, reply: any) => {
  const { pathname } = getRequestUrl(request);
  const games = await db.getGames();

  return renderAppPage(reply, {
    ...pageContextBase(pathname, 'games', 'All Games - CardMarket'),
    games
  });
};
