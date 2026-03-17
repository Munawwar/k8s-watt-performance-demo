import { db } from '../../lib/db.ts';
import { getRequestUrl, pageContextBase, renderAppPage } from '../utils.ts';

export default async (request: any, reply: any) => {
  const { pathname } = getRequestUrl(request);
  const [games, trendingCards, newReleases] = await Promise.all([
    db.getGames(),
    db.getTrendingCards(8),
    db.getNewReleaseSets(4)
  ]);

  return renderAppPage(reply, {
    ...pageContextBase(pathname, 'home', 'CardMarket - Trading Card Marketplace'),
    games,
    trendingCards,
    newReleases
  });
};
