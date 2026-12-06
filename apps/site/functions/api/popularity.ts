import { handlePopularityGet } from '../_analytics';
import type { PagesContext } from '../_types';

export function onRequestGet(context: PagesContext): Promise<Response> {
  return handlePopularityGet(context.env);
}

export function onRequest(): Response {
  return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'GET' } });
}
