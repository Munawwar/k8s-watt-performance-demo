import { hydrate } from 'preact';
import '../../app.css';

type AnyRecord = Record<string, any>;

type PageContext = {
  route: string;
  title?: string;
  urlPathname: string;
  message?: string;
  [key: string]: any;
};

declare global {
  interface Window {
    pageContext: PageContext;
  }
}

function navClass(pathname: string, href: string) {
  const active = href === '/' ? pathname === '/' : pathname.startsWith(href);
  return `text-gray-600 hover:text-gray-900 ${active ? 'font-semibold text-gray-900' : ''}`;
}

function buildSearchUrl(
  searchParams: AnyRecord,
  newParams: AnyRecord,
  resetPage = true
) {
  const merged: AnyRecord = { ...searchParams, ...newParams };
  if (resetPage) merged.page = '1';
  const query = new URLSearchParams();
  Object.entries(merged).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.set(key, String(value));
    }
  });
  return `/search?${query.toString()}`;
}

function HomePage({ pageContext }: { pageContext: PageContext }) {
  const games = pageContext.games || [];
  const trendingCards = pageContext.trendingCards || [];
  const newReleases = pageContext.newReleases || [];

  return (
    <div className="space-y-12">
      <section className="text-center py-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl text-white">
        <h1 className="text-4xl font-bold mb-4">Trading Card Marketplace</h1>
        <p className="text-xl opacity-90 mb-6">
          Buy and sell cards from your favorite games
        </p>
        <a
          href="/search"
          className="inline-block bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
        >
          Start Shopping
        </a>
      </section>

      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Browse by Game</h2>
          <a href="/games" className="text-blue-600 hover:underline">
            View All
          </a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {games.map((game: AnyRecord) => (
            <a
              key={game.id}
              href={`/games/${game.slug}`}
              className="bg-white rounded-lg shadow p-4 hover:shadow-md transition"
            >
              <div className="aspect-square bg-gray-100 rounded mb-3 flex items-center justify-center">
                <span className="text-3xl">{game.name.charAt(0)}</span>
              </div>
              <h3 className="font-semibold text-center">{game.name}</h3>
              <p className="text-sm text-gray-500 text-center">
                {Number(game.cardCount || 0).toLocaleString()} cards
              </p>
            </a>
          ))}
        </div>
      </section>

      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Trending Cards</h2>
          <a href="/search?sort=trending" className="text-blue-600 hover:underline">
            View All
          </a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {trendingCards.map((card: AnyRecord) => (
            <a
              key={card.id}
              href={`/cards/${card.id}`}
              className="bg-white rounded-lg shadow p-4 hover:shadow-md transition"
            >
              <div className="aspect-[3/4] bg-gray-100 rounded mb-3 flex items-center justify-center">
                <span className="text-gray-400 text-sm">{card.number}</span>
              </div>
              <h3 className="font-semibold text-sm truncate">{card.name}</h3>
              <p className="text-xs text-gray-500">{card.rarity}</p>
            </a>
          ))}
        </div>
      </section>

      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">New Releases</h2>
          <a href="/games" className="text-blue-600 hover:underline">
            View All Sets
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {newReleases.map((set: AnyRecord) => (
            <a
              key={set.id}
              href={`/sets/${set.slug}`}
              className="bg-white rounded-lg shadow p-4 hover:shadow-md transition"
            >
              <div className="aspect-video bg-gray-100 rounded mb-3 flex items-center justify-center">
                <span className="text-gray-400">{String(set.name || '').substring(0, 2)}</span>
              </div>
              <h3 className="font-semibold">{set.name}</h3>
              <p className="text-sm text-gray-500">
                {set.totalCards} cards | {set.releaseDate}
              </p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}

function GamesPage({ pageContext }: { pageContext: PageContext }) {
  const games = pageContext.games || [];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">All Games</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {games.map((game: AnyRecord) => (
          <a
            key={game.id}
            href={`/games/${game.slug}`}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition"
          >
            <div className="aspect-video bg-gray-100 rounded mb-4 flex items-center justify-center">
              <span className="text-5xl font-bold text-gray-300">
                {game.name.charAt(0)}
              </span>
            </div>
            <h2 className="text-xl font-bold mb-2">{game.name}</h2>
            <p className="text-gray-600 mb-4">{game.description}</p>
            <p className="text-sm text-blue-600">
              {Number(game.cardCount || 0).toLocaleString()} cards available
            </p>
          </a>
        ))}
      </div>
    </div>
  );
}

function GameDetailPage({ pageContext }: { pageContext: PageContext }) {
  const game = pageContext.game;

  return (
    <div>
      <div className="mb-8">
        <a href="/games" className="text-blue-600 hover:underline mb-4 inline-block">
          &larr; Back to Games
        </a>
        <h1 className="text-3xl font-bold">{game.name}</h1>
        <p className="text-gray-600 mt-2">{game.description}</p>
        <p className="text-sm text-gray-500 mt-1">
          {Number(game.cardCount || 0).toLocaleString()} total cards | {game.sets.length} sets
        </p>
      </div>

      <h2 className="text-2xl font-bold mb-6">Available Sets</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {game.sets.map((set: AnyRecord) => (
          <a
            key={set.id}
            href={`/sets/${set.slug}`}
            className="bg-white rounded-lg shadow p-6 hover:shadow-md transition"
          >
            <div className="aspect-video bg-gray-100 rounded mb-4 flex items-center justify-center">
              <span className="text-gray-400">{String(set.name || '').substring(0, 2)}</span>
            </div>
            <h3 className="text-lg font-bold">{set.name}</h3>
            <p className="text-sm text-gray-500">
              {set.totalCards} cards | Released {set.releaseDate}
            </p>
          </a>
        ))}
      </div>
    </div>
  );
}

function SetDetailPage({ pageContext }: { pageContext: PageContext }) {
  const set = pageContext.set;
  const page = pageContext.page;

  return (
    <div>
      <div className="mb-8">
        <a
          href={`/games/${set.game.slug}`}
          className="text-blue-600 hover:underline mb-4 inline-block"
        >
          &larr; Back to {set.game.name}
        </a>
        <h1 className="text-3xl font-bold">{set.name}</h1>
        <p className="text-gray-600 mt-2">
          {set.game.name} | {set.totalCards} cards | Released {set.releaseDate}
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {set.cards.map((card: AnyRecord) => (
          <a
            key={card.id}
            href={`/cards/${card.id}`}
            className="bg-white rounded-lg shadow p-3 hover:shadow-md transition"
          >
            <div className="aspect-[3/4] bg-gray-100 rounded mb-2 flex items-center justify-center">
              <span className="text-gray-400 text-xs">{card.number}</span>
            </div>
            <h3 className="font-semibold text-sm truncate">{card.name}</h3>
            <p className="text-xs text-gray-500 truncate">{card.rarity}</p>
          </a>
        ))}
      </div>

      {set.totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          {page > 1 && (
            <a
              href={`/sets/${set.slug}?page=${page - 1}`}
              className="px-4 py-2 bg-white border rounded hover:bg-gray-50"
            >
              Previous
            </a>
          )}
          <span className="px-4 py-2">
            Page {page} of {set.totalPages}
          </span>
          {page < set.totalPages && (
            <a
              href={`/sets/${set.slug}?page=${page + 1}`}
              className="px-4 py-2 bg-white border rounded hover:bg-gray-50"
            >
              Next
            </a>
          )}
        </div>
      )}
    </div>
  );
}

function CardDetailPage({ pageContext }: { pageContext: PageContext }) {
  const card = pageContext.card;
  const set = pageContext.set;
  const game = pageContext.game;
  const sellers = pageContext.sellers || [];
  const sellerMap = new Map<string, AnyRecord>(
    sellers.map((seller: AnyRecord) => [String(seller.id), seller])
  );

  return (
    <div>
      <div className="mb-6">
        <a href="/search" className="text-blue-600 hover:underline">
          &larr; Back to Search
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow p-4">
            <div className="aspect-[3/4] bg-gray-100 rounded flex items-center justify-center">
              <span className="text-gray-400">{card.number}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h1 className="text-3xl font-bold mb-2">{card.name}</h1>
            <p className="text-gray-600 mb-4">
              {game?.name} | {set?.name || card.setId} | {card.number}
            </p>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <span className="text-sm text-gray-500">Rarity</span>
                <p className="font-semibold">{card.rarity}</p>
              </div>
              <div>
                <span className="text-sm text-gray-500">Type</span>
                <p className="font-semibold">{card.type}</p>
              </div>
              {card.attributes?.artist && (
                <div>
                  <span className="text-sm text-gray-500">Artist</span>
                  <p className="font-semibold">{card.attributes.artist}</p>
                </div>
              )}
              {card.attributes?.hp && (
                <div>
                  <span className="text-sm text-gray-500">HP</span>
                  <p className="font-semibold">{card.attributes.hp}</p>
                </div>
              )}
            </div>

            {card.lowestPrice && (
              <div className="border-t pt-4">
                <span className="text-sm text-gray-500">Starting from</span>
                <p className="text-2xl font-bold text-green-600">
                  ${card.lowestPrice.toFixed(2)}
                </p>
                <p className="text-sm text-gray-500">
                  {card.listingCount} listings available
                </p>
              </div>
            )}
          </div>

          <div className="bg-white rounded-lg shadow">
            <div className="p-4 border-b">
              <h2 className="text-xl font-bold">Available Listings</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold">Seller</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">Condition</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">Language</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold">Price</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold">Qty</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {card.listings.slice(0, 20).map((listing: AnyRecord) => {
                    const seller = sellerMap.get(String(listing.sellerId));
                    return (
                      <tr key={listing.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3">
                          <a
                            href={`/sellers/${seller?.slug}`}
                            className="text-blue-600 hover:underline"
                          >
                            {seller?.name || 'Unknown'}
                          </a>
                          {seller && (
                            <span className="text-xs text-gray-500 ml-2">
                              ({seller.rating.toFixed(1)})
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`text-sm ${
                              listing.condition === 'Near Mint'
                                ? 'text-green-600'
                                : listing.condition === 'Lightly Played'
                                  ? 'text-yellow-600'
                                  : 'text-orange-600'
                            }`}
                          >
                            {listing.condition}
                          </span>
                          {listing.isFoil && (
                            <span className="ml-2 text-xs bg-purple-100 text-purple-700 px-1 rounded">
                              Foil
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-sm">{listing.language}</td>
                        <td className="px-4 py-3 text-right font-semibold">
                          ${listing.price.toFixed(2)}
                        </td>
                        <td className="px-4 py-3 text-right text-sm">
                          {listing.quantity}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {card.listings.length > 20 && (
              <div className="p-4 border-t text-center text-sm text-gray-500">
                Showing 20 of {card.listings.length} listings
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function SearchPage({ pageContext }: { pageContext: PageContext }) {
  const results = pageContext.results;
  const games = pageContext.games || [];
  const searchConfig = pageContext.searchConfig || {};
  const searchParams = pageContext.searchParams || {};

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Search Cards</h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow p-4 sticky top-4">
            <form method="get" action="/search">
              <div className="mb-4">
                <label className="block text-sm font-semibold mb-2">Search</label>
                <input
                  type="text"
                  name="q"
                  defaultValue={searchConfig.q}
                  placeholder="Card name..."
                  className="w-full border rounded px-3 py-2"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-semibold mb-2">Game</label>
                <select
                  name="game"
                  defaultValue={searchConfig.game}
                  className="w-full border rounded px-3 py-2"
                >
                  <option value="">All Games</option>
                  {games.map((game: AnyRecord) => (
                    <option key={game.id} value={game.slug}>
                      {game.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-semibold mb-2">Sort By</label>
                <select
                  name="sort"
                  defaultValue={searchConfig.sort}
                  className="w-full border rounded px-3 py-2"
                >
                  <option value="">Relevance</option>
                  <option value="name">Name</option>
                  <option value="price">Price</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white rounded py-2 hover:bg-blue-700"
              >
                Apply Filters
              </button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-3">
          <div className="flex justify-between items-center mb-4">
            <p className="text-gray-600">
              {Number(results.total || 0).toLocaleString()} results
              {searchConfig.q && ` for "${searchConfig.q}"`}
            </p>
            <div className="flex gap-2">
              <a
                href={buildSearchUrl(searchParams, { order: 'asc' })}
                className={`px-3 py-1 text-sm rounded ${
                  searchParams.order !== 'desc' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100'
                }`}
              >
                Asc
              </a>
              <a
                href={buildSearchUrl(searchParams, { order: 'desc' })}
                className={`px-3 py-1 text-sm rounded ${
                  searchParams.order === 'desc' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100'
                }`}
              >
                Desc
              </a>
            </div>
          </div>

          {results.items.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-8 text-center">
              <p className="text-gray-500">No cards found. Try adjusting your filters.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {results.items.map((card: AnyRecord) => (
                  <a
                    key={card.id}
                    href={`/cards/${card.id}`}
                    className="bg-white rounded-lg shadow p-3 hover:shadow-md transition"
                  >
                    <div className="aspect-[3/4] bg-gray-100 rounded mb-2 flex items-center justify-center">
                      <span className="text-gray-400 text-xs">{card.number}</span>
                    </div>
                    <h3 className="font-semibold text-sm truncate">{card.name}</h3>
                    <p className="text-xs text-gray-500">{card.rarity}</p>
                    <p className="text-xs text-gray-400">{card.type}</p>
                  </a>
                ))}
              </div>

              {results.totalPages > 1 && (
                <div className="flex justify-center gap-2 mt-8">
                  {results.page > 1 && (
                    <a
                      href={buildSearchUrl(searchParams, { page: String(results.page - 1) }, false)}
                      className="px-4 py-2 bg-white border rounded hover:bg-gray-50"
                    >
                      Previous
                    </a>
                  )}
                  <span className="px-4 py-2">
                    Page {results.page} of {results.totalPages}
                  </span>
                  {results.page < results.totalPages && (
                    <a
                      href={buildSearchUrl(searchParams, { page: String(results.page + 1) }, false)}
                      className="px-4 py-2 bg-white border rounded hover:bg-gray-50"
                    >
                      Next
                    </a>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function SellersPage({ pageContext }: { pageContext: PageContext }) {
  const sellers = pageContext.sellers || [];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Marketplace Sellers</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sellers.map((seller: AnyRecord) => (
          <a
            key={seller.id}
            href={`/sellers/${seller.slug}`}
            className="bg-white rounded-lg shadow p-6 hover:shadow-md transition"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-xl font-bold">{seller.name}</h2>
                <p className="text-sm text-gray-500">{seller.location}</p>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1">
                  <span className="text-yellow-500">&#9733;</span>
                  <span className="font-bold">{Number(seller.rating || 0).toFixed(1)}</span>
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-600">
              {Number(seller.salesCount || 0).toLocaleString()} sales completed
            </p>
          </a>
        ))}
      </div>
    </div>
  );
}

function SellerDetailPage({ pageContext }: { pageContext: PageContext }) {
  const seller = pageContext.seller;
  const cards = pageContext.cards || [];
  const page = pageContext.page;
  const cardMap = new Map<string, AnyRecord>(
    cards.map((card: AnyRecord) => [String(card.id), card])
  );

  return (
    <div>
      <div className="mb-8">
        <a href="/sellers" className="text-blue-600 hover:underline mb-4 inline-block">
          &larr; Back to Sellers
        </a>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold">{seller.name}</h1>
              <p className="text-gray-600 mt-1">{seller.location}</p>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1 text-xl">
                <span className="text-yellow-500">&#9733;</span>
                <span className="font-bold">{seller.rating.toFixed(1)}</span>
              </div>
              <p className="text-sm text-gray-500">
                {Number(seller.salesCount || 0).toLocaleString()} sales
              </p>
            </div>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-bold mb-6">Current Listings</h2>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold">Card</th>
              <th className="px-4 py-3 text-left text-sm font-semibold">Condition</th>
              <th className="px-4 py-3 text-left text-sm font-semibold">Language</th>
              <th className="px-4 py-3 text-right text-sm font-semibold">Price</th>
              <th className="px-4 py-3 text-right text-sm font-semibold">Stock</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {seller.listings.map((listing: AnyRecord) => {
              const card = cardMap.get(String(listing.cardId));
              return (
                <tr key={listing.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <a
                      href={`/cards/${listing.cardId}`}
                      className="text-blue-600 hover:underline"
                    >
                      {card?.name || listing.cardId}
                    </a>
                    <span className="text-xs text-gray-500 ml-2">
                      {card?.number}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`text-sm ${
                        listing.condition === 'Near Mint'
                          ? 'text-green-600'
                          : listing.condition === 'Lightly Played'
                            ? 'text-yellow-600'
                            : 'text-orange-600'
                      }`}
                    >
                      {listing.condition}
                    </span>
                    {listing.isFoil && (
                      <span className="ml-2 text-xs bg-purple-100 text-purple-700 px-1 rounded">
                        Foil
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm">{listing.language}</td>
                  <td className="px-4 py-3 text-right font-semibold">
                    ${listing.price.toFixed(2)}
                  </td>
                  <td className="px-4 py-3 text-right text-sm">{listing.quantity}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {seller.totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          {page > 1 && (
            <a
              href={`/sellers/${seller.slug}?page=${page - 1}`}
              className="px-4 py-2 bg-white border rounded hover:bg-gray-50"
            >
              Previous
            </a>
          )}
          <span className="px-4 py-2">
            Page {page} of {seller.totalPages}
          </span>
          {page < seller.totalPages && (
            <a
              href={`/sellers/${seller.slug}?page=${page + 1}`}
              className="px-4 py-2 bg-white border rounded hover:bg-gray-50"
            >
              Next
            </a>
          )}
        </div>
      )}
    </div>
  );
}

function CartPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

      <div className="bg-white rounded-lg shadow p-8 text-center">
        <div className="text-gray-400 text-6xl mb-4">&#128722;</div>
        <h2 className="text-xl font-semibold mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-6">
          Start browsing and add some cards to your cart!
        </p>
        <a
          href="/search"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Browse Cards
        </a>
      </div>

      <div className="mt-8 bg-gray-50 rounded-lg p-6">
        <h3 className="font-semibold mb-4">Cart Information</h3>
        <p className="text-sm text-gray-600">
          This is a benchmark application. Cart functionality is simplified for performance testing.
          In production, cart items would be persisted using session cookies or a database.
        </p>
      </div>
    </div>
  );
}

function NotFoundPage({ pageContext }: { pageContext: PageContext }) {
  return (
    <div className="pt-16 p-4 container mx-auto">
      <h1 className="text-3xl font-bold mb-4">404</h1>
      <p className="text-gray-600">{pageContext.message || 'The requested page could not be found.'}</p>
      <a href="/" className="text-blue-600 hover:underline mt-4 inline-block">
        &larr; Back to Home
      </a>
    </div>
  );
}

function renderRoute(pageContext: PageContext) {
  switch (pageContext.route) {
    case 'home':
      return <HomePage pageContext={pageContext} />;
    case 'games':
      return <GamesPage pageContext={pageContext} />;
    case 'game-detail':
      return <GameDetailPage pageContext={pageContext} />;
    case 'set-detail':
      return <SetDetailPage pageContext={pageContext} />;
    case 'card-detail':
      return <CardDetailPage pageContext={pageContext} />;
    case 'search':
      return <SearchPage pageContext={pageContext} />;
    case 'sellers':
      return <SellersPage pageContext={pageContext} />;
    case 'seller-detail':
      return <SellerDetailPage pageContext={pageContext} />;
    case 'cart':
      return <CartPage />;
    default:
      return <NotFoundPage pageContext={pageContext} />;
  }
}

function Page({ pageContext }: { pageContext: PageContext }) {
  const urlPathname = pageContext.urlPathname || '/';

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <a href="/" className="text-2xl font-bold text-blue-600">
              CardMarket
            </a>
            <div className="flex items-center gap-6">
              <a href="/games" className={navClass(urlPathname, '/games')}>
                Games
              </a>
              <a href="/search" className={navClass(urlPathname, '/search')}>
                Search
              </a>
              <a href="/sellers" className={navClass(urlPathname, '/sellers')}>
                Sellers
              </a>
              <a href="/cart" className={navClass(urlPathname, '/cart')}>
                Cart
              </a>
            </div>
          </nav>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 py-8">{renderRoute(pageContext)}</main>
      <footer className="bg-white border-t mt-auto">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center text-gray-500 text-sm">
          CardMarket - Trading Card Marketplace Benchmark
        </div>
      </footer>
    </div>
  );
}

if (!import.meta.env.SSR) {
  const root = document.querySelector('#root');
  if (root) {
    hydrate(<Page pageContext={window.pageContext} />, root);
  }

  if (import.meta.hot) {
    import.meta.hot.accept();
  }
}

function pageToHtml(pageContext: PageContext, renderToString: (node: any) => string) {
  return renderToString(<Page pageContext={pageContext} />);
}

export { pageToHtml };
