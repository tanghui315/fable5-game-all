import { handleEventPost } from '../_analytics';
import type { PagesContext } from '../_types';

export function onRequestPost(context: PagesContext): Promise<Response> {
  return handleEventPost(context.request, context.env, {
    waitUntil: (promise) => context.waitUntil(promise),
  });
}

export function onRequest(): Response {
  return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } });
}
