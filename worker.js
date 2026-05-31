export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === '/proxy') {
      const target = request.headers.get('X-Target-URL');
      if (!target) return new Response('No URL', { status: 400 });
      const res = await fetch(target, { method: request.method, headers: request.headers, body: request.body });
      return res;
    }
    return new Response('OK');
  }
};
