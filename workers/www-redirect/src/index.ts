/**
 * One-hop www → apex redirect for Barbados Shore Excursion.
 * Preserves path + query. Never touches apex.
 */
export default {
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);
    const target = new URL(url.pathname + url.search, "https://barbadosshoreexcursion.com");
    return Response.redirect(target.toString(), 301);
  },
};
