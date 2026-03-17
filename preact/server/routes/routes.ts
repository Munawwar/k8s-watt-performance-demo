export type RouteDefinition = {
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  pattern: string;
  handler: string;
  middlewares?: any[];
};

const routes: RouteDefinition[] = [
  {
    method: 'GET',
    pattern: '/',
    handler: './home/get-home.ts'
  },
  {
    method: 'GET',
    pattern: '/games',
    handler: './games/get-games.ts'
  },
  {
    method: 'GET',
    pattern: '/games/:slug',
    handler: './games/get-game-by-slug.ts'
  },
  {
    method: 'GET',
    pattern: '/sets/:slug',
    handler: './sets/get-set-by-slug.ts'
  },
  {
    method: 'GET',
    pattern: '/cards/:id',
    handler: './cards/get-card-by-id.ts'
  },
  {
    method: 'GET',
    pattern: '/search',
    handler: './search/get-search.ts'
  },
  {
    method: 'GET',
    pattern: '/sellers',
    handler: './sellers/get-sellers.ts'
  },
  {
    method: 'GET',
    pattern: '/sellers/:slug',
    handler: './sellers/get-seller-by-slug.ts'
  },
  {
    method: 'GET',
    pattern: '/cart',
    handler: './cart/get-cart.ts'
  },
  {
    method: 'GET',
    pattern: '/*',
    handler: './fallback/get-not-found.ts'
  }
];

export default routes;
