import { handleVotesGet, handleVotesPost } from '../_votes';
import type { PagesContext } from '../_types';

export function onRequestGet(context: PagesContext): Promise<Response> {
  return handleVotesGet(context.request, context.env);
}

export function onRequestPost(context: PagesContext): Promise<Response> {
  return handleVotesPost(context.request, context.env, {
    waitUntil: (promise) => context.waitUntil(promise),
  });
}

export function onRequest(): Response {
  return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'GET, POST' } });
}
