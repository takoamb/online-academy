import { saveInquiry } from './inquiries.js';

export default {
  async fetch(request, env) {
    const route = new URL(request.url).pathname;
    if (route === '/api/inquiries') return saveInquiry(request, env.DB);
    if (!['GET', 'HEAD'].includes(request.method)) return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
    const key = route === '/' ? '/index.html' : route;
    if (!Object.hasOwn(assets, key)) return new Response('Not found', { status: 404 });
    const [type, bytes] = assets[key];
    const body = request.method === 'HEAD' ? null : Uint8Array.from(atob(bytes), char => char.charCodeAt(0));
    return new Response(body, { headers: { 'Content-Type': type, 'X-Content-Type-Options': 'nosniff' } });
  }
};
