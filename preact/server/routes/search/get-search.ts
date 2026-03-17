import { db } from '../../lib/db.ts';
import { getRequestUrl, pageContextBase, renderAppPage } from '../utils.ts';

function parseFloatOrUndefined(value: string | null) {
  if (!value) return undefined;
  const parsed = parseFloat(value);
  return Number.isNaN(parsed) ? undefined : parsed;
}

export default async (request: any, reply: any) => {
  const url = getRequestUrl(request);
  const params = url.searchParams;

  const searchConfig: Record<string, any> = {
    q: params.get('q') || undefined,
    game: params.get('game') || undefined,
    set: params.get('set') || undefined,
    rarity: params.get('rarity') || undefined,
    page: parseInt(params.get('page') || '1', 10),
    limit: 24,
    sort: params.get('sort') || undefined,
    order: params.get('order') || 'asc'
  };

  searchConfig.minPrice = parseFloatOrUndefined(params.get('minPrice'));
  searchConfig.maxPrice = parseFloatOrUndefined(params.get('maxPrice'));

  const [results, games] = await Promise.all([
    db.searchCards(searchConfig),
    db.getGames()
  ]);

  const searchParams = Object.fromEntries(params.entries());

  return renderAppPage(reply, {
    ...pageContextBase(url.pathname, 'search', 'Search Cards - CardMarket'),
    results,
    games,
    searchConfig,
    searchParams
  });
};
